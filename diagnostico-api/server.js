/**
 * Diagnóstico grátis de sites da Pura Web (api.puraweb.com.br).
 *
 *   POST /diagnosticos      { site, nome, whatsapp, consentimento, origem }
 *                           responde { id } na hora; a análise (~1 min) roda
 *                           em segundo plano
 *   GET  /diagnosticos/:id  relatório: status "analisando", "pronto" ou "erro"
 *   GET  /health            para conferir se o serviço está no ar
 *
 * O relatório não leva nome nem telefone: quem tem o link vê só a análise do
 * site. O contato vai por e-mail para a Pura Web e fica em leads.jsonl.
 */
import http from "node:http";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "./lib/env.js";
import { InputError, parseLead, parseSite, resolveSite } from "./lib/input.js";
import { checkExtras, fetchMainPage } from "./lib/site-check.js";
import { runPageSpeed } from "./lib/pagespeed.js";
import { buildReport, publicReport } from "./lib/report.js";
import { createNotifier } from "./lib/notify.js";
import { createWebhook } from "./lib/webhook.js";
import { createStore } from "./lib/store.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
loadEnv(path.join(ROOT, ".env"));
const env = process.env;

const config = {
  port: Number(env.PORT || 3020),
  host: env.HOST || "127.0.0.1",
  origins: (env.ORIGENS || "https://puraweb.com.br").split(",").map((s) => s.trim()).filter(Boolean),
  siteUrl: (env.SITE_URL || "https://puraweb.com.br").replace(/\/+$/, ""),
  dataDir: env.DATA_DIR || path.join(ROOT, "dados"),
  psiKey: env.PSI_API_KEY || "",
  maxRunning: Number(env.MAX_SIMULTANEOS || 3),
  maxQueue: Number(env.MAX_FILA || 20),
  perIpHour: Number(env.LIMITE_IP_HORA || 6),
  perIpDay: Number(env.LIMITE_IP_DIA || 20),
  perDay: Number(env.LIMITE_DIA || 300),
  smtp: {
    host: env.SMTP_HOST || "mail.puraweb.com.br",
    port: Number(env.SMTP_PORT || 465),
    user: env.SMTP_USER || "",
    pass: env.SMTP_PASS || "",
  },
  notifyTo: env.AVISO_PARA || "contato@puraweb.com.br",
  signature: env.ASSINATURA || "o Eliel, da Pura Web",
  // Aviso para o n8n, que repassa ao Telegram. Só liga com os dois preenchidos
  webhook: {
    url: env.N8N_WEBHOOK_URL || "",
    secret: env.N8N_WEBHOOK_SECRET || "",
  },
};

// O mesmo texto do aceite no formulário: fica registrado com cada contato
const CONSENT_TEXT = "Autorizo a Pura Web a falar comigo pelo WhatsApp sobre este diagnóstico.";
const REUSE_MS = 10 * 60_000; // o mesmo site de novo em 10 min reaproveita a análise
const STALE_MS = 6 * 60_000; // "analisando" há mais tempo e fora da fila: foi interrompida
const JOB_TIMEOUT_MS = 170_000;

const log = (...args) => console.log(new Date().toISOString(), ...args);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function withTimeout(promise, ms) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`análise passou de ${ms / 1000} s`)), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

/* ------------------------------------------------------------- limites -- */

class RateLimit {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.hits = new Map();
  }
  recent(key) {
    const now = Date.now();
    const list = (this.hits.get(key) || []).filter((t) => now - t < this.windowMs);
    if (list.length) this.hits.set(key, list);
    else this.hits.delete(key);
    return list;
  }
  allows(key) {
    return this.recent(key).length < this.limit;
  }
  add(key) {
    this.hits.set(key, [...this.recent(key), Date.now()]);
  }
  sweep() {
    for (const key of [...this.hits.keys()]) this.recent(key);
  }
}

const perIpHour = new RateLimit(config.perIpHour, 60 * 60_000);
const perIpDay = new RateLimit(config.perIpDay, 24 * 60 * 60_000);
const perDay = new RateLimit(config.perDay, 24 * 60 * 60_000);

/** Análises recentes por domínio: { id, at, job, failed } */
const recentByHost = new Map();
/** "whatsapp|domínio" -> quando pediu (para não duplicar o contato) */
const recentLeads = new Map();

/* ---------------------------------------------------------------- fila -- */

let running = 0;
const waiting = [];
const activeIds = new Set();

function enqueue(task) {
  return new Promise((resolve) => {
    const start = async () => {
      running++;
      try {
        resolve(await task());
      } catch (err) {
        log("erro inesperado na fila:", err);
        resolve(null);
      } finally {
        running--;
        waiting.shift()?.();
      }
    };
    if (running < config.maxRunning) start();
    else waiting.push(start);
  });
}

/* ------------------------------------------------------------- análise -- */

async function pageSpeed(url, strategy) {
  const started = Date.now();
  try {
    return await runPageSpeed(url, strategy, { key: config.psiKey });
  } catch (err) {
    const retry = (err.status >= 500 || err.code === "ECONNRESET") && Date.now() - started < 45_000;
    if (!retry) throw err;
    log(`PageSpeed ${strategy} falhou (${err.code}), tentando de novo`);
    return runPageSpeed(url, strategy, { key: config.psiKey });
  }
}

async function analyze(target) {
  const page = await fetchMainPage(target);
  // O Google testa o endereço que funcionou para nós (com www, http etc.)
  const psiUrl = page.reachable && page.status < 400 ? page.finalUrl : target.href;
  const psiErrors = {};
  const psi = (strategy) =>
    pageSpeed(psiUrl, strategy).catch((err) => {
      psiErrors[strategy] = `${err.code || ""} ${err.message}`.trim().slice(0, 200);
      log(`PageSpeed ${strategy} sem resultado para ${target.hostname}: ${psiErrors[strategy]}`);
      return null;
    });
  const [extras, mobile, desktop] = await Promise.all([
    checkExtras(page).catch(() => null),
    psi("mobile"),
    psi("desktop"),
  ]);
  return buildReport({ target, page, extras, mobile, desktop, psiErrors });
}

async function runJob(id, target, createdAt) {
  activeIds.add(id);
  let report;
  try {
    const built = await withTimeout(analyze(target), JOB_TIMEOUT_MS);
    report = { id, status: "pronto", createdAt, finishedAt: new Date().toISOString(), ...built };
    log(`diagnóstico ${id} pronto: ${target.hostname} (${report.summary.headline})`);
  } catch (err) {
    log(`diagnóstico ${id} falhou: ${target.hostname}:`, err.stack || err);
    report = {
      id,
      status: "erro",
      createdAt,
      finishedAt: new Date().toISOString(),
      site: { url: target.href, host: target.hostname },
      mensagem: "Não conseguimos concluir a análise. Tente de novo em alguns minutos.",
    };
  }
  try {
    await store.saveReport(publicReport(report));
  } catch (err) {
    log(`erro ao salvar o relatório ${id}:`, err);
  }
  activeIds.delete(id);
  return report;
}

async function notifyLead(lead, report) {
  if (!report) return;
  if (!notifier) {
    log(`contato recebido no diagnóstico ${report.id} (e-mail desligado: veja leads.jsonl)`);
    return;
  }
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await notifier.sendLead(lead, report);
      log(`aviso enviado por e-mail: ${report.id}`);
      return;
    } catch (err) {
      log(`falha no e-mail do diagnóstico ${report.id} (tentativa ${attempt}): ${err.message}`);
      if (attempt === 1) await sleep(60_000);
    }
  }
}

/** Aviso para o n8n (Telegram). Falhar aqui não atrapalha o e-mail nem o cliente */
async function notifyWebhook(lead, report) {
  if (!report || !webhook) return;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await webhook.sendLead(lead, report);
      log(`aviso enviado ao n8n: ${report.id}`);
      return;
    } catch (err) {
      log(`falha no aviso ao n8n do diagnóstico ${report.id} (tentativa ${attempt}): ${err.message}`);
      if (attempt === 1) await sleep(10_000);
    }
  }
}

/* ---------------------------------------------------------------- HTTP -- */

function send(res, status, body) {
  const json = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(json),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(json);
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (origin && config.origins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
}

/** IP do visitante: o nginx (na mesma máquina) informa em X-Real-IP */
function clientIp(req) {
  const remote = req.socket.remoteAddress || "";
  if (remote !== "127.0.0.1" && remote !== "::1" && remote !== "::ffff:127.0.0.1") return remote;
  const real = String(req.headers["x-real-ip"] || "").trim();
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",").pop().trim();
  return real || forwarded || remote;
}

function readJson(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooBig = false;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) tooBig = true;
      else chunks.push(chunk);
    });
    req.on("end", () => {
      if (tooBig) return reject(Object.assign(new Error("pedido grande demais"), { status: 413 }));
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "null"));
      } catch {
        reject(Object.assign(new Error("JSON inválido"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

async function handleCreate(req, res, ip) {
  let body;
  try {
    body = await readJson(req, 10_000);
  } catch (err) {
    return send(res, err.status || 400, { erro: "Pedido inválido." });
  }
  if (!body || typeof body !== "object") return send(res, 400, { erro: "Pedido inválido." });

  // Campo invisível preenchido ou envio rápido demais: quase sempre um robô
  if (body.nao_preencher || (typeof body.t === "number" && body.t < 2_500)) {
    log(`pedido descartado (robô?) de ${ip}`);
    return send(res, 400, { erro: "Não foi possível enviar. Atualize a página e tente de novo." });
  }

  let target;
  let lead;
  try {
    target = parseSite(body.site);
    lead = parseLead(body);
    if (!perIpHour.allows(ip) || !perIpDay.allows(ip)) {
      return send(res, 429, { erro: "Você já fez vários diagnósticos agora. Tente de novo mais tarde." });
    }
    target = await resolveSite(target);
  } catch (err) {
    if (err instanceof InputError) return send(res, 400, { erro: err.message, campo: err.field, codigo: err.code });
    log("erro ao validar o site:", err.message);
    return send(res, 503, { erro: "Não conseguimos conferir esse endereço agora. Tente de novo em instantes." });
  }

  const now = Date.now();
  const createdAt = new Date(now).toISOString();
  const recent = recentByHost.get(target.hostname);
  let id;
  let job;

  if (recent && now - recent.at < REUSE_MS && !recent.failed) {
    ({ id, job } = recent);
  } else {
    if (!perDay.allows("total") || waiting.length >= config.maxQueue) {
      return send(res, 503, { erro: "Muita gente usando o diagnóstico agora. Tente de novo em alguns minutos." });
    }
    perDay.add("total");
    id = crypto.randomBytes(9).toString("base64url");
    await store.saveReport({ id, status: "analisando", createdAt, site: { url: target.href, host: target.hostname } });
    const entry = { id, at: now, failed: false, job: null };
    entry.job = enqueue(() => runJob(id, target, createdAt)).then((report) => {
      if (!report || report.status !== "pronto") entry.failed = true;
      return report;
    });
    job = entry.job;
    recentByHost.set(target.hostname, entry);
  }
  perIpHour.add(ip);
  perIpDay.add(ip);

  // A mesma pessoa pedindo o mesmo site de novo (clique duplo, página
  // recarregada): devolve o mesmo diagnóstico sem repetir o contato e o e-mail
  const leadKey = `${lead.whatsapp}|${target.hostname}`;
  const seenAt = recentLeads.get(leadKey);
  recentLeads.set(leadKey, now);
  if (seenAt && now - seenAt < REUSE_MS && recent?.id === id) {
    log(`pedido repetido ${id}: ${target.hostname}`);
    return send(res, 202, { id });
  }

  const leadRecord = {
    diagnostico: id,
    createdAt,
    nome: lead.nome,
    whatsapp: lead.whatsapp,
    site: target.href,
    origem: lead.origem,
    consentimento: { texto: CONSENT_TEXT, em: createdAt },
  };
  await store.addLead(leadRecord);
  // O e-mail e o n8n rodam juntos: se um demora ou falha, o outro não espera
  job
    .then((report) => Promise.all([notifyLead(leadRecord, report), notifyWebhook(leadRecord, report)]))
    .catch((err) => log("erro no aviso:", err));

  log(`novo diagnóstico ${id}: ${target.hostname}${recent?.id === id ? " (análise reaproveitada)" : ""}`);
  return send(res, 202, { id });
}

async function handleGet(res, id) {
  const report = await store.loadReport(id);
  if (!report) return send(res, 404, { erro: "Diagnóstico não encontrado." });
  if (report.status === "analisando" && !activeIds.has(id) && Date.now() - Date.parse(report.createdAt) > STALE_MS) {
    // Na fila ainda conta como "analisando"; fora dela, a análise se perdeu
    const queued = [...recentByHost.values()].some((entry) => entry.id === id && !entry.failed);
    if (!queued) {
      return send(res, 200, { ...report, status: "erro", mensagem: "A análise foi interrompida. Faça o diagnóstico de novo." });
    }
  }
  return send(res, 200, report);
}

const server = http.createServer(async (req, res) => {
  try {
    applyCors(req, res);
    const { pathname } = new URL(req.url, "http://localhost");

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
      });
      return res.end();
    }
    if (req.method === "GET" && pathname === "/health") return send(res, 200, { ok: true });
    if (req.method === "POST" && pathname === "/diagnosticos") return await handleCreate(req, res, clientIp(req));

    const match = /^\/diagnosticos\/([A-Za-z0-9_-]{8,40})$/.exec(pathname);
    if (req.method === "GET" && match) return await handleGet(res, match[1]);

    return send(res, 404, { erro: "Endereço não encontrado." });
  } catch (err) {
    log("erro em", req.method, req.url, err.stack || err);
    if (!res.headersSent) send(res, 500, { erro: "Erro no servidor. Tente de novo em instantes." });
    else res.end();
  }
});
server.requestTimeout = 20_000;
server.headersTimeout = 15_000;
server.keepAliveTimeout = 5_000;

/* --------------------------------------------------------------- início -- */

const store = await createStore(config.dataDir);
const notifier = createNotifier({
  ...config.smtp,
  to: config.notifyTo,
  signature: config.signature,
  siteUrl: config.siteUrl,
});
const webhook = createWebhook({
  ...config.webhook,
  signature: config.signature,
  siteUrl: config.siteUrl,
});

server.listen(config.port, config.host, () => {
  log(`diagnóstico no ar em http://${config.host}:${config.port}`);
  log(`PageSpeed: ${config.psiKey ? "com chave" : "SEM CHAVE (cota pública, falha com frequência)"}`);
  log(`aviso por e-mail: ${notifier ? `ligado (${config.smtp.user} -> ${config.notifyTo})` : "DESLIGADO (falta SMTP_USER/SMTP_PASS no .env)"}`);
  log(`aviso por Telegram (n8n): ${webhook ? "ligado" : "DESLIGADO (falta N8N_WEBHOOK_URL/N8N_WEBHOOK_SECRET no .env)"}`);
});

notifier?.verify().then(
  () => log("SMTP: login ok"),
  (err) => log(`SMTP: falha no login (${err.message})`),
);

setInterval(() => {
  perIpHour.sweep();
  perIpDay.sweep();
  perDay.sweep();
  for (const [host, entry] of recentByHost) {
    if (Date.now() - entry.at > REUSE_MS && !activeIds.has(entry.id)) recentByHost.delete(host);
  }
  for (const [key, at] of recentLeads) {
    if (Date.now() - at > REUSE_MS) recentLeads.delete(key);
  }
}, 10 * 60_000).unref();

let closing = false;
async function shutdown(signal) {
  if (closing) return;
  closing = true;
  log(`${signal} recebido: terminando as análises em andamento`);
  server.close();
  const until = Date.now() + 25_000;
  while (activeIds.size && Date.now() < until) await sleep(500);
  process.exit(0);
}
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("unhandledRejection", (err) => log("promessa rejeitada sem tratamento:", err));
