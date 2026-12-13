/**
 * Cliente do serviço do diagnóstico grátis (pasta diagnostico-api, rodando
 * na VPS em api.puraweb.com.br). Para testar com o serviço local:
 * NEXT_PUBLIC_DIAGNOSTICO_API=http://localhost:3020 npm run dev
 */
export const DIAGNOSTICO_API = (process.env.NEXT_PUBLIC_DIAGNOSTICO_API || "https://api.puraweb.com.br").replace(/\/+$/, "");

export type Nivel = "ok" | "warn" | "bad";

export interface ItemDiagnostico {
  id: string;
  level: Nivel;
  title: string;
  text: string;
}

export interface Velocidade {
  score: number;
  level: Nivel;
  verdict: string;
  lcpMs: number | null;
  tbtMs: number | null;
  text: string;
}

export interface Oportunidade {
  key: string;
  title: string;
  text: string;
  savingsMs: number;
}

export interface Relatorio {
  id: string;
  status: "analisando" | "pronto" | "erro";
  createdAt: string;
  finishedAt?: string;
  mensagem?: string;
  site: { url: string; host: string; finalUrl?: string | null };
  reachable?: boolean;
  speed?: { mobile: Velocidade | null; desktop: Velocidade | null };
  checks?: ItemDiagnostico[];
  opportunities?: Oportunidade[];
  images?: { screenshot: string | null; filmstrip: { ms: number; img: string }[] };
  summary?: { bad: number; warn: number; ok: number; headline: string };
  notes?: string[];
}

export interface PedidoDiagnostico {
  site: string;
  nome: string;
  whatsapp: string;
  consentimento: boolean;
  /** Campo invisível: só robôs preenchem */
  nao_preencher: string;
  /** Milissegundos entre abrir o formulário e enviar */
  t: number;
  origem: Record<string, string>;
}

export class ErroDiagnostico extends Error {
  campo?: string;
  codigo?: string;

  constructor(message: string, campo?: string, codigo?: string) {
    super(message);
    this.campo = campo;
    this.codigo = codigo;
  }
}

/** Começa a análise e devolve o id do relatório */
export async function criarDiagnostico(pedido: PedidoDiagnostico): Promise<string> {
  let res: Response;
  try {
    res = await fetch(`${DIAGNOSTICO_API}/diagnosticos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pedido),
    });
  } catch {
    throw new ErroDiagnostico("Não conseguimos falar com o servidor. Confira sua internet e tente de novo.");
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.id) {
    throw new ErroDiagnostico(
      json.erro || "Não foi possível começar o diagnóstico. Tente de novo em instantes.",
      json.campo || undefined,
      json.codigo || undefined,
    );
  }
  return json.id;
}

/** null quando o relatório não existe */
export async function buscarDiagnostico(id: string): Promise<Relatorio | null> {
  const res = await fetch(`${DIAGNOSTICO_API}/diagnosticos/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** 1234 -> "1,2" */
export const segundos = (ms: number) => (ms / 1000).toFixed(1).replace(".", ",");
