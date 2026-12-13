/**
 * Validação do formulário. As mensagens de erro vão direto para a tela do
 * visitante, então são escritas para ele.
 */
import dns from "node:dns/promises";
import net from "node:net";
import { isPublicIPv4 } from "./safe-fetch.js";

export class InputError extends Error {
  constructor(message, field, code = null) {
    super(message);
    this.field = field;
    this.code = code;
  }
}

// Endereços que não são o site da própria empresa
const NOT_A_SITE = [
  "instagram.com", "facebook.com", "fb.com", "fb.me", "linktr.ee", "linktree.com", "beacons.ai",
  "wa.me", "whatsapp.com", "tiktok.com", "youtube.com", "youtu.be", "linkedin.com", "twitter.com",
  "x.com", "threads.net", "pinterest.com", "kwai.com", "google.com", "g.page", "goo.gl", "bit.ly",
  "ifood.com.br", "mercadolivre.com.br", "olx.com.br", "shopee.com.br",
];

const HOSTNAME = /^(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;

const NOT_A_URL = "Esse endereço não parece um site. Exemplo: www.suaempresa.com.br";

/** Texto digitado -> URL https (se o site não tiver https, a análise tenta http) */
export function parseSite(raw) {
  let text = String(raw ?? "").trim().replace(/\s+/g, "");
  if (!text) throw new InputError("Informe o endereço do seu site.", "site");
  if (text.length > 300) throw new InputError("Esse endereço está longo demais.", "site");

  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) {
    if (!/^https?:\/\//i.test(text)) throw new InputError(NOT_A_URL, "site");
  } else {
    text = `https://${text}`;
  }

  let url;
  try {
    url = new URL(text);
  } catch {
    throw new InputError(NOT_A_URL, "site");
  }
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new InputError("Informe o endereço sem número de porta.", "site");
  }
  url.protocol = "https:";
  url.port = "";
  url.hash = "";
  url.username = "";
  url.password = "";

  const host = url.hostname.replace(/\.$/, "").toLowerCase();
  if (net.isIP(host.replace(/^\[|\]$/g, "")) || !HOSTNAME.test(host)) throw new InputError(NOT_A_URL, "site");

  const bare = host.replace(/^www\./, "");
  if (NOT_A_SITE.some((s) => bare === s || bare.endsWith(`.${s}`))) {
    throw new InputError("Esse é o endereço de uma rede social ou de outro serviço, não de um site próprio.", "site", "nao-e-site");
  }
  url.hostname = host;
  return url;
}

// Consulta DNS direta: responde "não existe" na hora (o resolvedor do sistema
// pode demorar vários segundos para isso)
const resolver = new dns.Resolver({ timeout: 3_000, tries: 2 });

async function lookup(host) {
  try {
    return (await resolver.resolve4(host)).map((address) => ({ address }));
  } catch (err) {
    if (["ENOTFOUND", "ENODATA", "ENONAME"].includes(err.code)) return [];
    throw err;
  }
}

/**
 * Confere se o domínio existe antes de gastar a análise. Se "empresa.com.br"
 * não existir mas "www.empresa.com.br" sim, segue com o www.
 */
export async function resolveSite(url) {
  let addresses = await lookup(url.hostname);
  if (!addresses.length && !url.hostname.startsWith("www.")) {
    const withWww = `www.${url.hostname}`;
    const alt = await lookup(withWww);
    if (alt.length) {
      url.hostname = withWww;
      addresses = alt;
    }
  }
  if (!addresses.length) {
    throw new InputError(`Não encontramos o site ${url.hostname}. Confira se o endereço está certo.`, "site", "nao-encontrado");
  }
  if (addresses.some((a) => !isPublicIPv4(a.address))) {
    throw new InputError("Esse endereço não pode ser analisado.", "site", "bloqueado");
  }
  return url;
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

export function parseLead(body) {
  const nome = String(body.nome ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  if (nome.length < 2) throw new InputError("Informe o seu nome.", "nome");
  if (nome.length > 80 || /https?:|www\.|[<>]/i.test(nome)) throw new InputError("Informe só o seu nome.", "nome");

  let whatsapp = String(body.whatsapp ?? "").replace(/\D/g, "").replace(/^0+/, "");
  if (whatsapp.length === 10 || whatsapp.length === 11) whatsapp = `55${whatsapp}`;
  if (!/^55[1-9]{2}9?\d{8}$/.test(whatsapp)) {
    throw new InputError("Informe o WhatsApp com DDD. Exemplo: (41) 99999-9999", "whatsapp");
  }

  if (body.consentimento !== true) {
    throw new InputError("Marque a autorização para podermos falar com você sobre o diagnóstico.", "consentimento");
  }

  // De onde o visitante veio (anúncio, campanha), para saber o que dá resultado
  const origem = {};
  if (body.origem && typeof body.origem === "object") {
    for (const key of UTM_KEYS) {
      const value = body.origem[key];
      if (typeof value === "string" && value.trim()) origem[key] = value.trim().slice(0, 150);
    }
  }
  return { nome, whatsapp, origem };
}
