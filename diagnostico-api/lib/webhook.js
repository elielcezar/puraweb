/**
 * Aviso de novo diagnóstico para o n8n, que repassa ao Telegram do dono.
 * Só liga com N8N_WEBHOOK_URL e N8N_WEBHOOK_SECRET no .env. O segredo vai no
 * cabeçalho X-Webhook-Secret e o n8n o confere (credencial "Header Auth").
 *
 * Além do texto pronto para o Telegram (em HTML, para os links ficarem curtos),
 * o corpo leva os dados do contato em campos separados, para o n8n poder fazer
 * outras coisas com eles depois.
 */
import { formatPhone, speedLine, whatsappMessage } from "./notify.js";

const DETAILS_MAX = 2500; // o limite do Telegram é 4096 caracteres por mensagem

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** HTML do Telegram (só <b> e <a>); o que mais importa vem primeiro, o fim pode ser cortado */
export function composeTelegramHtml({ lead, report, reportUrl, waLink }) {
  const host = report.site?.host || lead.site;
  const done = report.status === "pronto";
  const bad = done ? report.checks.filter((c) => c.level === "bad") : [];
  const warn = done ? report.checks.filter((c) => c.level === "warn") : [];
  const origin = Object.entries(lead.origem || {}).map(([k, v]) => `${k}=${v}`).join(", ");

  let details = (
    done
      ? [
          `Resumo: ${report.summary.headline}`,
          speedLine("Celular", report.speed?.mobile),
          speedLine("Computador", report.speed?.desktop),
          ...(bad.length ? [`Problemas: ${bad.map((c) => c.title).join("; ")}`] : []),
          ...(warn.length ? [`Atenção: ${warn.map((c) => c.title).join("; ")}`] : []),
        ]
      : ["A análise automática não terminou: vale olhar o site manualmente."]
  ).join("\n");
  if (details.length > DETAILS_MAX) details = `${details.slice(0, DETAILS_MAX - 1)}…`;

  return [
    `📊 <b>Novo diagnóstico no site: ${escapeHtml(host)}</b>`,
    "",
    `Nome: ${escapeHtml(lead.nome)}`,
    `WhatsApp: ${escapeHtml(formatPhone(lead.whatsapp))}`,
    `Site: ${escapeHtml(lead.site)}`,
    ...(origin ? [`Origem: ${escapeHtml(origin)}`] : []),
    "",
    `<a href="${escapeHtml(reportUrl)}">Ver o relatório</a>`,
    `<a href="${escapeHtml(waLink)}">Responder no WhatsApp (mensagem pronta)</a>`,
    "",
    escapeHtml(details),
  ].join("\n");
}

/** null quando faltam N8N_WEBHOOK_URL ou N8N_WEBHOOK_SECRET: o aviso fica só no e-mail */
export function createWebhook({ url, secret, signature, siteUrl, timeoutMs = 10_000 }) {
  if (!url || !secret) return null;

  return {
    async sendLead(lead, report) {
      const reportUrl = `${siteUrl}/diagnostico/?id=${encodeURIComponent(report.id)}`;
      const message = whatsappMessage(lead, report, { signature, reportUrl });
      const waLink = `https://wa.me/${lead.whatsapp}?text=${encodeURIComponent(message)}`;

      const payload = {
        evento: "novo_diagnostico",
        id: report.id,
        criadoEm: lead.createdAt,
        nome: lead.nome,
        whatsapp: lead.whatsapp, // só dígitos, com 55 na frente
        site: lead.site,
        host: report.site?.host || lead.site,
        origem: lead.origem || {},
        consentimento: lead.consentimento,
        status: report.status,
        relatorioUrl: reportUrl,
        waLink,
        textoHtml: composeTelegramHtml({ lead, report, reportUrl, waLink }),
      };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) throw new Error(`o n8n respondeu ${res.status}`);
    },
  };
}
