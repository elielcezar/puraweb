/**
 * PageSpeed Insights (Lighthouse rodando nos servidores do Google): nota de
 * velocidade, métricas, itens de SEO da página já renderizada e as imagens
 * de como o site abre no celular.
 */
import https from "node:https";
import zlib from "node:zlib";

const ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

function psiError(code, message, status) {
  return Object.assign(new Error(message), { code, status });
}

function getJson(url, timeoutMs) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (err, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve(value);
    };

    // IPv4 de propósito: a chave pode estar restrita ao IP (v4) da VPS
    const req = https.get(url, { family: 4, headers: { Accept: "application/json", "Accept-Encoding": "gzip" } }, (res) => {
      const stream = /gzip/i.test(res.headers["content-encoding"] || "") ? res.pipe(zlib.createGunzip()) : res;
      const chunks = [];
      stream.on("data", (chunk) => chunks.push(chunk));
      stream.on("end", () => {
        try {
          finish(null, { status: res.statusCode, data: JSON.parse(Buffer.concat(chunks).toString("utf8")) });
        } catch {
          finish(psiError("PSI_JSON", `resposta inválida do PageSpeed (${res.statusCode})`, res.statusCode));
        }
      });
      stream.on("error", (err) => finish(err));
    });
    req.on("error", (err) => finish(err));
    const timer = setTimeout(() => {
      finish(psiError("PSI_TIMEOUT", "o PageSpeed demorou demais"));
      req.destroy();
    }, timeoutMs);
  });
}

/** strategy: "mobile" ou "desktop". Nunca registre a URL montada: ela leva a chave. */
export async function runPageSpeed(url, strategy, { key = "", timeoutMs = 90_000 } = {}) {
  const params = new URLSearchParams({ url, strategy, locale: "pt_BR" });
  for (const category of ["performance", "seo", "best-practices"]) params.append("category", category);
  if (key) params.set("key", key);

  const { status, data } = await getJson(`${ENDPOINT}?${params}`, timeoutMs);
  if (status !== 200) {
    throw psiError(`PSI_${status}`, String(data?.error?.message || `PageSpeed respondeu ${status}`).slice(0, 300), status);
  }
  const lh = data?.lighthouseResult;
  if (!lh) throw psiError("PSI_VAZIO", "PageSpeed sem resultado");
  if (lh.runtimeError?.code && lh.runtimeError.code !== "NO_ERROR") {
    throw psiError(lh.runtimeError.code, String(lh.runtimeError.message || lh.runtimeError.code).slice(0, 300));
  }
  return summarizeLighthouse(lh, { withImages: strategy === "mobile" });
}

/**
 * Auditorias que viram dicas em linguagem simples (o texto fica em
 * report.js). O Lighthouse 13 trocou várias auditorias antigas por
 * "insights": as duas versões estão aqui.
 */
const TIP_BY_AUDIT = {
  "image-delivery-insight": "imagens",
  "uses-optimized-images": "imagens",
  "modern-image-formats": "imagens",
  "uses-responsive-images": "imagens",
  "offscreen-images": "imagens",
  "efficient-animated-content": "imagens",
  "document-latency-insight": "servidor",
  "server-response-time": "servidor",
  "uses-text-compression": "servidor",
  "render-blocking-insight": "bloqueio",
  "render-blocking-resources": "bloqueio",
  "unused-javascript": "javascript",
  "legacy-javascript-insight": "javascript",
  "legacy-javascript": "javascript",
  "duplicated-javascript-insight": "javascript",
  "duplicated-javascript": "javascript",
  "unminified-javascript": "javascript",
  "mainthread-work-breakdown": "processamento",
  "bootup-time": "processamento",
  "unused-css-rules": "css",
  "unminified-css": "css",
  "font-display-insight": "fontes",
  "font-display": "fontes",
  "third-parties-insight": "terceiros",
  "third-party-summary": "terceiros",
  "cache-insight": "cache",
  "uses-long-cache-ttl": "cache",
  "lcp-discovery-insight": "destaque",
  "prioritize-lcp-image": "destaque",
  "lcp-lazy-loaded": "destaque",
  redirects: "redirecionamentos",
};

function pickOpportunities(audits) {
  const best = new Map();
  for (const [id, audit] of Object.entries(audits)) {
    const key = TIP_BY_AUDIT[id];
    if (!key || typeof audit.score !== "number" || audit.score >= 0.9) continue;
    const savings = audit.metricSavings || {};
    const loadMs = Math.max(savings.LCP || 0, savings.FCP || 0, audit.details?.overallSavingsMs || 0);
    const weight = loadMs + (savings.TBT || 0) * 0.5;
    if (weight < 150) continue;
    const previous = best.get(key);
    if (!previous || weight > previous.weight) best.set(key, { key, savingsMs: Math.round(loadMs), weight });
  }
  return [...best.values()]
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 4)
    .map(({ key, savingsMs }) => ({ key, savingsMs }));
}

function pickFrames(items = [], max = 6) {
  if (items.length <= max) return items.map((f) => ({ ms: Math.round(f.timing), img: f.data }));
  const step = (items.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => items[Math.round(i * step)]).map((f) => ({
    ms: Math.round(f.timing),
    img: f.data,
  }));
}

/** Serviços que a página carregou de fato (inclui os que entram por JavaScript) */
function detectFromRequests(audits) {
  const urls = (audits["network-requests"]?.details?.items || []).map((item) => String(item.url || ""));
  const any = (re) => urls.some((u) => re.test(u));
  return {
    ga: any(/google-analytics\.com\/|googletagmanager\.com\/gtag\//i),
    gtm: any(/googletagmanager\.com\/gtm\.js/i),
    metaPixel: any(/connect\.facebook\.net\/.*fbevents/i),
    whatsapp: any(/whatsapp/i),
  };
}

export function summarizeLighthouse(lh, { withImages = false } = {}) {
  const audits = lh.audits || {};
  const num = (id) => (typeof audits[id]?.numericValue === "number" ? audits[id].numericValue : null);
  const passed = (id) => (typeof audits[id]?.score === "number" ? audits[id].score >= 0.9 : null);
  const category = (id) => {
    const score = lh.categories?.[id]?.score;
    return typeof score === "number" ? Math.round(score * 100) : null;
  };

  return {
    lighthouse: lh.lighthouseVersion || null,
    finalUrl: lh.finalDisplayedUrl || lh.finalUrl || null,
    scores: {
      performance: category("performance"),
      seo: category("seo"),
      bestPractices: category("best-practices"),
    },
    metrics: {
      fcp: num("first-contentful-paint"),
      lcp: num("largest-contentful-paint"),
      tbt: num("total-blocking-time"),
      cls: num("cumulative-layout-shift"),
      speedIndex: num("speed-index"),
    },
    bytes: num("total-byte-weight"),
    seo: {
      title: passed("document-title"),
      description: passed("meta-description"),
      crawlable: passed("is-crawlable"),
      https: passed("is-on-https"),
      viewport: passed("viewport-insight") ?? passed("viewport"),
      statusOk: passed("http-status-code"),
    },
    loaded: detectFromRequests(audits),
    opportunities: pickOpportunities(audits),
    screenshot: withImages ? audits["final-screenshot"]?.details?.data || null : null,
    filmstrip: withImages ? pickFrames(audits["screenshot-thumbnails"]?.details?.items) : [],
  };
}
