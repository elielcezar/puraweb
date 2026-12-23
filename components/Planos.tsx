import { Check } from "lucide-react";
import BotaoWa from "@/components/BotaoWa";
import { whatsappLink } from "@/lib/contact";
import "./Planos.css";

/**
 * Tabelas de preços da home, logo depois da chamada do diagnóstico: um bloco
 * para quem precisa de um site novo (3 planos) e outro para quem já tem um
 * (2 planos). Primeira versão: o conteúdo e os valores ficam nas listas abaixo
 * para serem ajustados sem mexer na marcação.
 */

export type Plano = {
  /** Usado no atributo de rastreio do clique no WhatsApp */
  slug: string;
  nome: string;
  /** Preço cheio, mostrado pequeno e riscado */
  de: string;
  /** Preço atual, mostrado grande */
  por: string;
  /** Texto pequeno ao lado do preço atual, como "/mês" */
  sufixo?: string;
  /** Linha antes da lista, como "Tudo do Profissional mais:" */
  intro?: string;
  itens: string[];
  /** Card em destaque: maior, com selo e botão verde */
  destaque?: boolean;
  selo?: string;
};

// Exportadas para a página /precos/ montar o texto e o JSON-LD com os mesmos valores
export const PLANOS_SITE_NOVO: Plano[] = [
  {
    slug: "essencial",
    nome: "Essencial",
    de: "R$ 790",
    por: "490",
    itens: [
      "Página única, até 6 seções",
      "Modelo pronto adaptado à sua marca",
      "Google Analytics",
      "Botão de WhatsApp",
      "3 rodadas de ajustes",
      "Sem painel de edição",
      "90 dias de acompanhamento",
    ],
  },
  {
    slug: "profissional",
    nome: "Profissional",
    de: "R$ 1.200",
    por: "900",
    destaque: true,
    selo: "Mais indicado",
    itens: [
      "Painel de administração (WordPress/Elementor)",
      "Todas as páginas essenciais (Início, Sobre, Serviços, Equipe, Contato), até o limite de 10 páginas",
      "3 rodadas de ajustes",
      "Formulário de contato",
      "Google Analytics",
      "Botão de WhatsApp",
      "90 dias de acompanhamento",
    ],
  },
  {
    slug: "e-commerce",
    nome: "E-Commerce",
    de: "R$ 2.000",
    por: "1.800",
    intro: "Tudo do Profissional mais:",
    itens: [
      "Loja online com catálogo de produtos 100% editável",
      "Até 30 produtos pré-cadastrados",
      "Aceite pagamentos via Pix, boleto e cartões de crédito",
      "Integração com Facebook Business (seu catálogo aparece direto no Facebook)",
    ],
  },
];

export const PLANOS_SITE_EXISTENTE: Plano[] = [
  {
    slug: "cuidado",
    nome: "Plano Cuidado",
    de: "R$ 130",
    por: "90",
    sufixo: "/mês",
    itens: [
      "Backup diário do site armazenado na nuvem (AWS)",
      "Atualizações mensais de bibliotecas de código, plugins e sistemas críticos",
      "Monitoramento 24h por dia, 7 dias por semana",
      "Até 5 ajustes de conteúdo e design por mês",
      "Relatório mensal de desempenho",
    ],
  },
  {
    slug: "diagnostico-completo",
    nome: "Diagnóstico Completo",
    de: "R$ 300",
    por: "150",
    sufixo: "/diagnóstico",
    itens: [
      "Diagnóstico profundo do site, feito por IA e pelo nosso time de especialistas",
      "Análise de estrutura de código, bibliotecas e componentes",
      "Testes de usabilidade",
      "Análise de desempenho no Google: SEO e velocidade de carregamento",
      "Relatório técnico com descrição dos problemas encontrados, plano de correção e valores",
    ],
  },
];

/** Como o bloco chama o que vende: aparece no botão e na mensagem do WhatsApp */
type Termo = "pacote" | "plano";

function CardPlano({ plano, termo }: { plano: Plano; termo: Termo }) {
  const { slug, nome, de, por, sufixo, intro, itens, destaque, selo } = plano;
  const mensagem = `Olá! Vim pelo site da Pura Web e tenho interesse no ${termo} ${nome.replace(/^Plano /, "")}.`;

  return (
    <article className={destaque ? "pw-pl-card pw-pl-card-destaque" : "pw-pl-card"}>
      {destaque && selo && <span className="pw-pl-selo">{selo}</span>}

      <h3 className="pw-pl-nome">{nome}</h3>

      <p className="pw-pl-preco">
        <span className="sr-only">De </span>
        <s className="pw-pl-de">{de}</s>
        <span className="sr-only"> por </span>
        <span className="pw-pl-por">
          <span className="pw-pl-moeda">R$</span>
          {por}
          {sufixo && <span className="pw-pl-sufixo">{sufixo}</span>}
        </span>
      </p>

      {intro && <p className="pw-pl-intro">{intro}</p>}

      <ul className="pw-pl-lista">
        {itens.map((item) => (
          <li key={item}>
            <Check className="pw-pl-check" size={18} strokeWidth={3} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <BotaoWa href={whatsappLink(mensagem)} data-wa-local={`plano-${slug}`} className="pw-pl-botao">
        Quero este {termo}
      </BotaoWa>
    </article>
  );
}

function Bloco({
  id,
  tituloId,
  fundo,
  script,
  titulo,
  termo,
  planos,
}: {
  id: string;
  tituloId: string;
  fundo: "nevoa" | "verde";
  script: string;
  titulo: string;
  termo: Termo;
  planos: Plano[];
}) {
  return (
    <section id={id} className={`pw-pl pw-pl-${fundo}`} aria-labelledby={tituloId}>
      <div className="pw-pl-inner">
        <h2 id={tituloId} className="pw-pl-titulo">
          <span className="pw-pl-script">{script}</span>
          <span className="pw-pl-titulo-main">{titulo}</span>
        </h2>

        <div className={`pw-pl-grid pw-pl-grid-${planos.length}`}>
          {planos.map((plano) => (
            <CardPlano key={plano.slug} plano={plano} termo={termo} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Os cards de "site novo" soltos, sem seção nem título, para usar dentro de outra página */
export function PlanosSiteNovo() {
  return (
    <div className="pw-pl pw-pl-solto">
      <div className="pw-pl-inner">
        <div className={`pw-pl-grid pw-pl-grid-${PLANOS_SITE_NOVO.length}`}>
          {PLANOS_SITE_NOVO.map((plano) => (
            <CardPlano key={plano.slug} plano={plano} termo="pacote" />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Os dois blocos de preços; com `soSiteNovo`, só o primeiro (a home usa PlanosSiteExistente no lugar do outro) */
export default function Planos({ soSiteNovo = false }: { soSiteNovo?: boolean }) {
  return (
    <>
      <Bloco
        id="planos"
        tituloId="pw-pl-titulo-novo"
        fundo="nevoa"
        script="Para quem precisa de"
        titulo="um site novo"
        termo="pacote"
        planos={PLANOS_SITE_NOVO}
      />
      {!soSiteNovo && (
        <Bloco
          id="planos-site-existente"
          tituloId="pw-pl-titulo-existente"
          fundo="verde"
          script="Para você que"
          titulo="já tem um site"
          termo="plano"
          planos={PLANOS_SITE_EXISTENTE}
        />
      )}
    </>
  );
}
