/**
 * Aviso de novo diagnóstico por e-mail (SMTP da Hostgator), com um link que
 * abre o WhatsApp do contato com a mensagem pronta: é só revisar e enviar.
 */
import nodemailer from "nodemailer";

const secs = (ms) => (ms / 1000).toFixed(1).replace(".", ",");
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function formatPhone(digits) {
  const local = String(digits).replace(/^55/, "");
  if (local.length === 11) return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  if (local.length === 10) return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  return `+${digits}`;
}

/** "JOÃO silva" -> "João"; nomes com maiúsculas no meio ficam como vieram */
export function firstName(nome) {
  const first = String(nome).trim().split(/\s+/)[0] || String(nome);
  if (first === first.toLowerCase() || first === first.toUpperCase()) {
    return first.charAt(0).toLocaleUpperCase("pt-BR") + first.slice(1).toLocaleLowerCase("pt-BR");
  }
  return first;
}

export function whatsappMessage(lead, report, { signature, reportUrl }) {
  const name = firstName(lead.nome);
  const host = report.site?.host || lead.site;
  if (report.status !== "pronto") {
    return [
      `Oi, ${name}! Aqui é ${signature}.`,
      `Recebi o seu pedido de diagnóstico do site ${host}, mas a análise automática não conseguiu terminar.`,
      "Posso dar uma olhada pessoalmente e te mandar o resultado por aqui?",
    ].join("\n\n");
  }
  const lines = [
    `Oi, ${name}! Aqui é ${signature}.`,
    `Recebi o seu pedido de diagnóstico do site ${host}. O relatório completo está aqui: ${reportUrl}`,
  ];
  if (report.hook) lines.push(`O que mais me chamou atenção: ${report.hook}.`);
  lines.push("Posso te explicar em 5 minutos o que dá para melhorar?");
  return lines.join("\n\n");
}

export function speedLine(label, speed) {
  if (!speed) return `${label}: não medido`;
  return `${label}: nota ${speed.score} de 100 (${speed.verdict})${speed.lcpMs ? `, conteúdo em ${secs(speed.lcpMs)} s` : ""}`;
}

export function composeEmail({ lead, report, reportUrl, message, waLink }) {
  const host = report.site?.host || lead.site;
  const when = new Date(lead.createdAt).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });
  const phone = formatPhone(lead.whatsapp);
  const done = report.status === "pronto";
  const bad = done ? report.checks.filter((c) => c.level === "bad") : [];
  const warn = done ? report.checks.filter((c) => c.level === "warn") : [];
  const origin = Object.entries(lead.origem || {}).map(([k, v]) => `${k}=${v}`).join(", ");
  const info = report.info || {};
  const tech = [
    info.platform && `Plataforma: ${info.platform}`,
    info.server && `Servidor: ${info.server}`,
    info.poweredBy && `Tecnologia: ${info.poweredBy}`,
  ].filter(Boolean);

  const subject = `Novo diagnóstico: ${host} (${firstName(lead.nome)})`;

  const text = [
    `Novo pedido de diagnóstico grátis (${when})`,
    "",
    `Nome: ${lead.nome}`,
    `WhatsApp: ${phone}`,
    `Site: ${lead.site}`,
    ...(origin ? [`Origem: ${origin}`] : []),
    "",
    `Responder no WhatsApp (mensagem pronta): ${waLink}`,
    `Relatório: ${reportUrl}`,
    "",
    ...(done
      ? [
          `Resumo: ${report.summary.headline}`,
          speedLine("Celular", report.speed?.mobile),
          speedLine("Computador", report.speed?.desktop),
          ...(bad.length ? [`Problemas: ${bad.map((c) => c.title).join("; ")}`] : []),
          ...(warn.length ? [`Atenção: ${warn.map((c) => c.title).join("; ")}`] : []),
        ]
      : ["A análise automática não terminou: vale olhar o site manualmente."]),
    ...tech,
    "",
    "Mensagem pronta:",
    message,
  ].join("\n");

  const list = (items) =>
    `<ul style="margin:4px 0 12px;padding-left:20px">${items.map((c) => `<li>${escapeHtml(c.title)}</li>`).join("")}</ul>`;
  const row = (label, value) =>
    `<tr><td style="padding:3px 16px 3px 0;color:#6b7280;vertical-align:top">${label}</td><td style="padding:3px 0">${value}</td></tr>`;

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f3f4f6">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;padding:28px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1f2937">
  <p style="margin:0 0 4px;color:#6b7280;font-size:13px">Novo pedido de diagnóstico grátis · ${escapeHtml(when)}</p>
  <h1 style="margin:0 0 20px;font-size:22px">${escapeHtml(host)}</h1>
  <table cellpadding="0" cellspacing="0" style="margin:0 0 20px;font-size:15px">
    ${row("Nome", `<strong>${escapeHtml(lead.nome)}</strong>`)}
    ${row("WhatsApp", `<strong>${escapeHtml(phone)}</strong>`)}
    ${row("Site", `<a href="${escapeHtml(lead.site)}" style="color:#0053b1">${escapeHtml(lead.site)}</a>`)}
    ${origin ? row("Origem", escapeHtml(origin)) : ""}
  </table>
  <p style="margin:0 0 24px">
    <a href="${escapeHtml(waLink)}" style="display:inline-block;background:#25d366;color:#0b0f19;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">Responder no WhatsApp</a>
    <a href="${escapeHtml(reportUrl)}" style="display:inline-block;margin-left:12px;color:#0053b1">Ver o relatório</a>
  </p>
  ${done
    ? `<h2 style="margin:0 0 8px;font-size:17px">Resumo</h2>
  <p style="margin:0 0 8px">${escapeHtml(report.summary.headline)}</p>
  <p style="margin:0 0 12px">${escapeHtml(speedLine("Celular", report.speed?.mobile))}<br>${escapeHtml(speedLine("Computador", report.speed?.desktop))}</p>
  ${bad.length ? `<p style="margin:0"><strong>Problemas</strong></p>${list(bad)}` : ""}
  ${warn.length ? `<p style="margin:0"><strong>Pontos de atenção</strong></p>${list(warn)}` : ""}`
    : `<p style="margin:0 0 12px">A análise automática não terminou: vale olhar o site manualmente.</p>`}
  ${tech.length ? `<p style="margin:0 0 16px;color:#6b7280;font-size:13px">${tech.map(escapeHtml).join(" · ")}</p>` : ""}
  <h2 style="margin:16px 0 8px;font-size:17px">Mensagem pronta</h2>
  <p style="margin:0;padding:14px 16px;background:#f3f4f6;border-radius:8px;white-space:pre-line">${escapeHtml(message)}</p>
</div></body></html>`;

  return { subject, text, html };
}

/** null quando faltam SMTP_USER/SMTP_PASS: o contato fica só em leads.jsonl */
export function createNotifier({ host, port, user, pass, to, signature, siteUrl }) {
  if (!user || !pass) return null;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 30_000,
  });

  return {
    verify: () => transporter.verify(),
    async sendLead(lead, report) {
      const reportUrl = `${siteUrl}/diagnostico/?id=${encodeURIComponent(report.id)}`;
      const message = whatsappMessage(lead, report, { signature, reportUrl });
      const waLink = `https://wa.me/${lead.whatsapp}?text=${encodeURIComponent(message)}`;
      const { subject, text, html } = composeEmail({ lead, report, reportUrl, message, waLink });
      await transporter.sendMail({ from: { name: "Diagnóstico Pura Web", address: user }, to, subject, text, html });
    },
  };
}
