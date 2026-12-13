/**
 * O que dá para saber abrindo o site como um visitante: se abre, se tem
 * cadeado, o que o HTML da página inicial diz ao Google e às redes sociais,
 * robots.txt e sitemap.
 */
import { safeGet, decodeBody, isCertError } from "./safe-fetch.js";

/** Abre a página informada (https; se não houver, http) */
export async function fetchMainPage(target) {
  const out = {
    reachable: false,
    error: null,
    status: null,
    finalUrl: null,
    https: false,
    certError: null,
    server: null,
    poweredBy: null,
    xRobots: null,
    html: null,
    platform: null,
  };

  let res = null;
  let firstError = null;
  try {
    res = await safeGet(target.href);
  } catch (err) {
    firstError = err;
    if (isCertError(err)) {
      out.certError = err.code;
      res = await safeGet(target.href, { insecure: true }).catch(() => null);
    }
  }
  if (!res) {
    const plain = new URL(target.href);
    plain.protocol = "http:";
    try {
      res = await safeGet(plain.href, { totalMs: 15_000 });
    } catch (err) {
      const reason = firstError && firstError.code !== "ECONNREFUSED" ? firstError : err;
      out.error = { code: reason.code || "ERRO", message: String(reason.message || reason).slice(0, 200) };
      return out;
    }
  }

  out.reachable = true;
  out.status = res.status;
  out.finalUrl = res.url;
  out.https = res.url.startsWith("https:") && !out.certError;
  out.server = res.headers.server || null;
  out.poweredBy = res.headers["x-powered-by"] || null;
  out.xRobots = res.headers["x-robots-tag"] || null;

  const type = String(res.headers["content-type"] || "");
  const looksHtml = /html/i.test(type) || /^\s*</.test(res.body.subarray(0, 300).toString("latin1"));
  if (res.status < 400 && looksHtml) {
    const html = decodeBody(res.body, type);
    out.html = parseHtml(html);
    out.platform = detectPlatform(html, res.headers);
  }
  return out;
}

/** robots.txt, sitemap e o redirecionamento de http para https */
export async function checkExtras(page) {
  if (!page.reachable) return { robots: null, sitemap: null, httpRedirect: null };
  const origin = new URL(page.finalUrl).origin;
  const [robots, httpRedirect] = await Promise.all([
    fetchRobots(origin),
    page.https ? checkHttpRedirect(page.finalUrl) : Promise.resolve(null),
  ]);
  const sitemap = robots?.sitemaps?.length ? true : await findSitemap(origin);
  return { robots, sitemap, httpRedirect };
}

/** Quem digita o endereço sem https vai parar na versão com cadeado? */
async function checkHttpRedirect(httpsUrl) {
  const url = new URL(httpsUrl);
  url.protocol = "http:";
  url.pathname = "/";
  url.search = "";
  try {
    const res = await safeGet(url.href, { totalMs: 10_000, maxBytes: 64_000 });
    if (res.url.startsWith("https:")) return "redireciona";
    return res.status < 400 ? "abre-sem-https" : "erro";
  } catch (err) {
    // Chegou a um https com problema de certificado: ainda assim redirecionou
    return isCertError(err) ? "redireciona" : "sem-http";
  }
}

async function fetchRobots(origin) {
  try {
    const res = await safeGet(`${origin}/robots.txt`, { totalMs: 8_000, maxBytes: 300_000 });
    if (res.status !== 200) return { exists: false, blocksAll: false, sitemaps: [] };
    const text = decodeBody(res.body, res.headers["content-type"]);
    // Página de erro devolvida com status 200
    if (/<html|<!doctype/i.test(text.slice(0, 500))) return { exists: false, blocksAll: false, sitemaps: [] };
    return {
      exists: true,
      blocksAll: robotsBlocksAll(text),
      sitemaps: [...text.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)].map((m) => m[1]),
    };
  } catch {
    return null;
  }
}

/** true se o grupo do Googlebot (ou o geral "*") tem "Disallow: /" */
export function robotsBlocksAll(text) {
  const groups = [];
  let current = null;
  let lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const sep = line.indexOf(":");
    if (sep < 0) continue;
    const key = line.slice(0, sep).trim().toLowerCase();
    const value = line.slice(sep + 1).trim();
    if (key === "user-agent") {
      if (!current || !lastWasAgent) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else {
      if (current && (key === "allow" || key === "disallow")) current.rules.push([key, value]);
      lastWasAgent = false;
    }
  }
  const group = groups.find((g) => g.agents.includes("googlebot")) || groups.find((g) => g.agents.includes("*"));
  if (!group) return false;
  const blocked = group.rules.some(([k, v]) => k === "disallow" && v === "/");
  const reopened = group.rules.some(([k, v]) => k === "allow" && (v === "/" || v === "/$"));
  return blocked && !reopened;
}

async function findSitemap(origin) {
  let answered = false;
  for (const path of ["/sitemap.xml", "/sitemap_index.xml"]) {
    try {
      const res = await safeGet(`${origin}${path}`, { totalMs: 8_000, maxBytes: 200_000 });
      answered = true;
      if (res.status === 200 && /<(urlset|sitemapindex)\b/i.test(res.body.subarray(0, 20_000).toString("utf8"))) {
        return true;
      }
    } catch {
      // tenta o próximo
    }
  }
  return answered ? false : null;
}

/* ---------------------------------------------------------------- HTML -- */

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", copy: "©", reg: "®",
  ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»", ordm: "º", ordf: "ª",
  middot: "·", bull: "•", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", trade: "™",
};
const ACCENTS = { acute: "́", grave: "̀", circ: "̂", tilde: "̃", uml: "̈", cedil: "̧" };

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const hex = entity[1].toLowerCase() === "x";
      const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : match;
    }
    if (NAMED_ENTITIES[entity]) return NAMED_ENTITIES[entity];
    const accent = /^([a-zA-Z])(acute|grave|circ|tilde|uml|cedil)$/.exec(entity);
    return accent ? (accent[1] + ACCENTS[accent[2]]).normalize("NFC") : match;
  });
}

function cleanText(value) {
  if (value == null) return null;
  const text = decodeEntities(String(value)).replace(/\s+/g, " ").trim();
  return text ? text.slice(0, 300) : null;
}

function parseAttrs(tag) {
  const attrs = {};
  for (const m of tag.matchAll(/([^\s=/<>"']+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

export function parseHtml(html) {
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => parseAttrs(m[0]));
  const meta = (key) => {
    const found = metas.find((a) => (a.name || a.property || "").toLowerCase() === key);
    return found ? cleanText(found.content) : null;
  };
  const robots = [meta("robots"), meta("googlebot")].filter(Boolean).join(", ");

  return {
    title: cleanText(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]),
    description: meta("description"),
    viewport: meta("viewport"),
    robots: robots || null,
    noindex: /\b(noindex|none)\b/i.test(robots),
    ogImage: meta("og:image") || meta("twitter:image"),
    h1: (html.match(/<h1\b/gi) || []).length,
    lang: /<html\b[^>]*\blang\s*=\s*["']?([\w-]+)/i.exec(html)?.[1] || null,
    whatsapp: findWhatsapp(html),
    analytics: findAnalytics(html),
    copyrightYear: findCopyrightYear(html),
  };
}

/** "link" para link direto, "mencao" se o WhatsApp só aparece (widget, ícone) */
function findWhatsapp(html) {
  if (/wa\.me\/|api\.whatsapp\.com\/send|web\.whatsapp\.com\/send|whatsapp:\/\/send/i.test(html)) return "link";
  return /whatsapp/i.test(html) ? "mencao" : null;
}

function findAnalytics(html) {
  return {
    ga: /googletagmanager\.com\/gtag\/js|google-analytics\.com\/(?:analytics|ga)\.js|gtag\(\s*['"]config['"]\s*,\s*['"]G-/i.test(html),
    gtm: /googletagmanager\.com\/gtm\.js|['"]GTM-[A-Z0-9]{4,}['"]/i.test(html),
    metaPixel: /connect\.facebook\.net\/[^"']*fbevents\.js|fbq\(\s*['"]init['"]/i.test(html),
  };
}

/** Maior ano perto de "©"/"copyright" (ignorando scripts e estilos) */
function findCopyrightYear(html) {
  const text = html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ");
  const thisYear = new Date().getFullYear();
  const marker = /©|&copy;|&#169;|&#xa9;|\bcopyright\b|todos os direitos reservados/gi;
  let best = null;
  let m;
  while ((m = marker.exec(text))) {
    const near = text.slice(Math.max(0, m.index - 60), m.index + 160).replace(/<[^>]*>/g, " ");
    for (const y of near.matchAll(/\b(19[89]\d|20\d\d)\b/g)) {
      const year = Number(y[1]);
      if (year <= thisYear + 1) best = Math.max(best ?? 0, year);
    }
  }
  return best;
}

/** Plataforma provável (vai só no e-mail, para a conversa de venda) */
function detectPlatform(html, headers) {
  const tests = [
    ["Wix", () => headers["x-wix-request-id"] || /static\.wixstatic\.com|_wixCssImports|wix-bolt/i.test(html)],
    ["Shopify", () => /cdn\.shopify\.com|Shopify\.theme/i.test(html)],
    ["Nuvemshop", () => /nuvemshop|tiendanube/i.test(html)],
    ["Loja Integrada", () => /lojaintegrada|cdn\.awsli\.com\.br/i.test(html)],
    ["Tray", () => /tray\.com\.br|traycorp|tcdn\.com\.br/i.test(html)],
    ["Squarespace", () => /static1\.squarespace\.com|squarespace-cdn/i.test(html)],
    ["Webnode", () => /webnode/i.test(html)],
    ["Construtor da Hostinger", () => /zyrosite|hostinger-website-builder/i.test(html)],
    ["Construtor da GoDaddy", () => /img1\.wsimg\.com|godaddy/i.test(html)],
    ["Google Sites", () => /sites\.google\.com|gstatic\.com\/atari/i.test(html)],
    ["WordPress + Elementor", () => /wp-content\//i.test(html) && /elementor/i.test(html)],
    ["WordPress", () => /wp-content\/|wp-includes\//i.test(html)],
    ["Next.js", () => /\/_next\/static\//.test(html)],
  ];
  for (const [name, test] of tests) if (test()) return name;
  return null;
}
