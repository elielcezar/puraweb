/**
 * GET seguro para endereços digitados por visitantes.
 *
 * O serviço abre qualquer site informado no formulário, então não pode ser
 * usado para alcançar a rede interna da VPS (n8n, banco, painel etc.):
 *  - só http/https, nas portas 80 e 443, sem usuário/senha na URL e sem IP
 *    digitado direto;
 *  - o IP é conferido na hora da conexão (lookup próprio), o que vale também
 *    para cada redirecionamento e para DNS que muda entre a checagem e a
 *    conexão;
 *  - só IPv4 público: redes privadas, loopback, link-local etc. são recusadas;
 *  - limite de tempo total e de tamanho (contado depois de descompactar).
 */
import http from "node:http";
import https from "node:https";
import dns from "node:dns";
import net from "node:net";
import zlib from "node:zlib";

// Navegador comum: alguns sites bloqueiam robôs e o diagnóstico precisa ver o
// que o visitante vê
export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36";

const BLOCKED_RANGES = [
  "0.0.0.0/8", "10.0.0.0/8", "100.64.0.0/10", "127.0.0.0/8", "169.254.0.0/16",
  "172.16.0.0/12", "192.0.0.0/24", "192.0.2.0/24", "192.88.99.0/24", "192.168.0.0/16",
  "198.18.0.0/15", "198.51.100.0/24", "203.0.113.0/24", "224.0.0.0/4", "240.0.0.0/4",
].map((cidr) => {
  const [ip, bits] = cidr.split("/");
  const mask = Number(bits) === 0 ? 0 : (0xffffffff << (32 - Number(bits))) >>> 0;
  return { base: (ipToInt(ip) & mask) >>> 0, mask };
});

function ipToInt(ip) {
  return ip.split(".").reduce((n, part) => ((n << 8) | Number(part)) >>> 0, 0);
}

export function isPublicIPv4(ip) {
  if (!net.isIPv4(ip)) return false;
  const n = ipToInt(ip);
  return !BLOCKED_RANGES.some(({ base, mask }) => ((n & mask) >>> 0) === base);
}

export function fetchError(code, message) {
  return Object.assign(new Error(message), { code });
}

/** Resolve o nome só em IPv4 e recusa a conexão se algum IP não for público */
function guardedLookup(hostname, options, callback) {
  dns.lookup(hostname, { family: 4, all: true }, (err, addresses) => {
    if (err) return callback(err);
    if (!addresses.length || addresses.some((a) => !isPublicIPv4(a.address))) {
      return callback(fetchError("EBLOCKED", "endereço fora da internet pública"));
    }
    if (options && options.all) {
      return callback(null, addresses.map((a) => ({ address: a.address, family: 4 })));
    }
    return callback(null, addresses[0].address, 4);
  });
}

export function assertAllowedUrl(url) {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw fetchError("EBLOCKED", "protocolo não permitido");
  }
  if (url.username || url.password) throw fetchError("EBLOCKED", "endereço com usuário e senha");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw fetchError("EBLOCKED", "porta não permitida");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host)) throw fetchError("EBLOCKED", "endereço IP direto não é aceito");
  if (!host.includes(".") || /(^|\.)(localhost|local|internal|lan|home|arpa)$/i.test(host)) {
    throw fetchError("EBLOCKED", "nome de rede interna");
  }
}

const CERT_ERRORS = new Set([
  "CERT_HAS_EXPIRED", "CERT_NOT_YET_VALID", "CERT_REVOKED", "CERT_UNTRUSTED",
  "ERR_TLS_CERT_ALTNAME_INVALID", "DEPTH_ZERO_SELF_SIGNED_CERT", "SELF_SIGNED_CERT_IN_CHAIN",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE", "UNABLE_TO_GET_ISSUER_CERT", "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
]);

export const isCertError = (err) => CERT_ERRORS.has(err?.code);

function requestOnce(url, { timeoutMs, maxBytes, insecure }) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (err, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve(value);
    };

    const lib = url.protocol === "https:" ? https : http;
    const req = lib.request(url, {
      method: "GET",
      agent: false,
      lookup: guardedLookup,
      family: 4,
      rejectUnauthorized: !insecure,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.6",
        "Accept-Encoding": "gzip, deflate, br",
      },
    });

    const timer = setTimeout(() => {
      finish(fetchError("ETIMEDOUT", "o site demorou demais para responder"));
      req.destroy();
    }, timeoutMs);

    req.on("error", (err) => finish(err));
    req.on("response", (res) => {
      const base = { status: res.statusCode, headers: res.headers };

      // Redirecionamento: só o cabeçalho interessa
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        finish(null, { ...base, body: Buffer.alloc(0), truncated: false });
        res.destroy();
        return;
      }

      let stream = res;
      const encoding = String(res.headers["content-encoding"] || "").trim().toLowerCase();
      if (encoding === "gzip" || encoding === "x-gzip") stream = res.pipe(zlib.createGunzip());
      else if (encoding === "deflate") stream = res.pipe(zlib.createInflate());
      else if (encoding === "br") stream = res.pipe(zlib.createBrotliDecompress());

      const chunks = [];
      let size = 0;
      stream.on("data", (chunk) => {
        if (settled) return;
        size += chunk.length;
        if (size > maxBytes) {
          chunks.push(chunk.subarray(0, chunk.length - (size - maxBytes)));
          finish(null, { ...base, body: Buffer.concat(chunks), truncated: true });
          res.destroy();
          return;
        }
        chunks.push(chunk);
      });
      stream.on("end", () => finish(null, { ...base, body: Buffer.concat(chunks), truncated: false }));
      stream.on("error", (err) => finish(err));
      res.on("error", (err) => finish(err));
      res.on("close", () => {
        if (!res.complete) finish(fetchError("ECONNRESET", "a conexão caiu antes do fim"));
      });
    });
    req.end();
  });
}

/**
 * GET com redirecionamentos seguidos um a um (cada destino passa pelas mesmas
 * regras). Devolve { status, headers, body (Buffer), truncated, url, hops }.
 */
export async function safeGet(input, {
  totalMs = 20_000,
  maxBytes = 2_500_000,
  maxRedirects = 5,
  insecure = false,
  followRedirects = true,
} = {}) {
  const deadline = Date.now() + totalMs;
  let url = new URL(input);
  const hops = [];

  for (let i = 0; ; i++) {
    assertAllowedUrl(url);
    const remaining = deadline - Date.now();
    if (remaining <= 0) throw fetchError("ETIMEDOUT", "o site demorou demais para responder");

    const res = await requestOnce(url, { timeoutMs: remaining, maxBytes, insecure });
    hops.push({ url: url.href, status: res.status });

    const location = res.headers.location;
    if (followRedirects && res.status >= 300 && res.status < 400 && location) {
      if (i >= maxRedirects) throw fetchError("EREDIRECTS", "redirecionamentos demais");
      url = new URL(location, url);
      continue;
    }
    return { ...res, url: url.href, hops };
  }
}

/** Texto da resposta no charset declarado (cabeçalho ou <meta>), senão UTF-8 */
export function decodeBody(buffer, contentType = "") {
  let charset = /charset\s*=\s*["']?([\w.:-]+)/i.exec(contentType)?.[1];
  if (!charset) {
    const head = buffer.subarray(0, 4096).toString("latin1");
    charset = /<meta[^>]+charset\s*=\s*["']?([\w.:-]+)/i.exec(head)?.[1];
  }
  try {
    return new TextDecoder((charset || "utf-8").toLowerCase()).decode(buffer);
  } catch {
    return new TextDecoder("utf-8").decode(buffer);
  }
}
