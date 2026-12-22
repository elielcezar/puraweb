import type { Metadata } from "next";
import { asset } from "@/lib/contact";
import { EMPRESA_ID, SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import {
  BotaoWhatsapp,
  Cabeca,
  ChamadaFinal,
  Faq,
  LinksRelacionados,
  PaginaInterna,
  Passos,
  Secao,
  Topo,
} from "@/components/Paginas/blocos";
import Planos, { PLANOS_SITE_EXISTENTE, PLANOS_SITE_NOVO, type Plano } from "@/components/Planos";

/**
 * Página de preços (/precos/): o "quanto custa" de verdade, no HTML. Os valores
 * vêm de components/Planos.tsx (os mesmos cards da home), então mudar o preço
 * lá muda a tabela, o texto e o JSON-LD desta página de uma vez.
 */

const CAMINHO = "/precos/";
const [ESSENCIAL, PROFISSIONAL, ECOMMERCE] = PLANOS_SITE_NOVO;
const [CUIDADO] = PLANOS_SITE_EXISTENTE;

const TITULO = "Quanto Custa um Site? Preços e Planos | Pura Web";
const DESCRICAO = `Quanto custa um site, uma landing page ou uma loja online? Sites a partir de R$ ${ESSENCIAL.por}, loja a partir de R$ ${ECOMMERCE.por}. Pagamento único, em até 12x sem juros.`;

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Vim pela página de preços da Pura Web e quero um orçamento.";

const PASSOS = [
  {
    titulo: "Você chama no WhatsApp",
    texto: "Conta o que a sua empresa faz, o que vende e o que espera do site ou da loja.",
  },
  {
    titulo: "A gente faz a simulação grátis",
    texto: "Você vê como fica, com a sua marca e as suas cores, e recebe o orçamento por escrito. Sem compromisso.",
  },
  {
    titulo: "Você decide",
    texto: "Aprovou? A gente monta tudo. Não aprovou a simulação? Você não paga nada.",
  },
];

/** "1.800" -> 1800 */
const numero = (valor: string) => Number(valor.replace(/\./g, "").replace(",", "."));

const PERGUNTAS = [
  {
    pergunta: "Quanto custa um site profissional?",
    resposta: (
      <>
        <p>
          O plano {ESSENCIAL.nome}, de página única, custa R$ {ESSENCIAL.por}. O plano {PROFISSIONAL.nome}, com painel
          de administração e até 10 páginas, custa R$ {PROFISSIONAL.por}. Landing pages entram na mesma faixa de preço.
        </p>
        <p>
          O pagamento é único e pode ser parcelado em até 12x sem juros no cartão. Detalhes em{" "}
          <a href={asset("/criacao-de-sites/")}>criação de sites</a> e <a href={asset("/landing-page/")}>landing page</a>.
        </p>
      </>
    ),
  },
  {
    pergunta: "Quanto custa uma loja online?",
    resposta: (
      <p>
        O plano {ECOMMERCE.nome} custa R$ {ECOMMERCE.por}, em pagamento único, com catálogo de produtos editável por
        você. Veja o que vem na loja na página de <a href={asset("/loja-online/")}>loja online</a>.
      </p>
    ),
  },
  {
    pergunta: "Tem mensalidade?",
    resposta: (
      <p>
        Pela criação do site ou da loja, não: o pagamento é único. Se você quiser que a gente cuide de backup,
        atualizações e pequenas alterações depois, existe o {CUIDADO.nome}, opcional, a R$ {CUIDADO.por}
        {CUIDADO.sufixo}.
      </p>
    ),
  },
  {
    pergunta: "Posso parcelar?",
    resposta: <p>Pode. O pagamento da criação pode ser parcelado em até 12x sem juros no cartão.</p>,
  },
  {
    pergunta: "O que não está incluído no preço?",
    resposta: (
      <p>
        Hospedagem e domínio ficam por sua conta, e a gente configura os dois. Nas lojas, também ficam por sua conta as
        taxas do meio de pagamento em cada venda.
      </p>
    ),
  },
  {
    pergunta: "A simulação e o orçamento custam alguma coisa?",
    resposta: <p>Não. A simulação com a sua marca e o orçamento são grátis e sem compromisso.</p>,
  },
];

/** Um plano como oferta, para o JSON-LD */
const ofertaLd = (plano: Plano, tipo: string) => ({
  "@type": "Offer",
  name: plano.nome,
  description: plano.itens.join("; "),
  price: numero(plano.por),
  priceCurrency: "BRL",
  itemOffered: { "@type": "Service", name: tipo },
  // só o que é cobrado por mês é declarado como mensal ("/diagnóstico" é preço por diagnóstico)
  ...(plano.sufixo === "/mês"
    ? {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: numero(plano.por),
          priceCurrency: "BRL",
          unitCode: "MON",
        },
      }
    : {}),
});

const jsonLd = [
  {
    "@type": "Service",
    "@id": `${SITE_URL}${CAMINHO}#servico`,
    name: "Criação de sites, landing pages e lojas online",
    description: DESCRICAO,
    url: `${SITE_URL}${CAMINHO}`,
    provider: { "@id": EMPRESA_ID },
    areaServed: [
      { "@type": "City", name: "Curitiba" },
      { "@type": "Country", name: "Brasil" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Planos da Pura Web",
      itemListElement: [
        ofertaLd(ESSENCIAL, "Site de página única ou landing page"),
        ofertaLd(PROFISSIONAL, "Site institucional"),
        ofertaLd(ECOMMERCE, "Loja online"),
        ...PLANOS_SITE_EXISTENTE.map((plano) => ofertaLd(plano, "Cuidado e diagnóstico de site existente")),
      ],
    },
  },
  breadcrumbLd([{ nome: "Preços", caminho: CAMINHO }]),
];

export default function PrecosPage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Preço dito na cara"
        titulo={
          <>
            Quanto custa o seu <span className="lv-destaque">site</span>?
          </>
        }
        abertura={`Aqui o preço é publicado. Sites e landing pages a partir de R$ ${ESSENCIAL.por}, loja online a partir de R$ ${ECOMMERCE.por}. Pagamento único pela criação, em até 12x sem juros no cartão.`}
      >
        <p className="lv-final-contato">Valores de dezembro de 2026.</p>
        <div className="pg-acoes">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero um orçamento grátis</BotaoWhatsapp>
        </div>
      </Topo>

      {/* A mesma tabela da home: um bloco para site novo, outro para quem já tem site */}
      <Planos />

      <Secao id="como-chegamos" fundo="petroleo">
        <Cabeca subtitulo="Como fechamos o valor">Você vê antes de pagar</Cabeca>
        <Passos itens={PASSOS} />
        <div className="lv-centro">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero um orçamento grátis</BotaoWhatsapp>
        </div>
      </Secao>

      <Secao id="o-que-muda" fundo="claro" estreita>
        <div className="pg-prosa">
          <h2>O que muda o preço</h2>
          <p>Os valores acima são o ponto de partida. O orçamento final sobe quando o projeto pede mais, por exemplo:</p>
          <ul>
            <li>mais páginas e seções do que o plano inclui;</li>
            <li>funcionalidades especiais, combinadas caso a caso;</li>
            <li>
              na loja online: integrações especiais, fotos de catálogo, venda de ingressos para eventos e produtos
              personalizados.
            </li>
          </ul>
          <p>Nada disso é surpresa: entra no orçamento por escrito, antes de você fechar.</p>

          <h2>O que fica por sua conta</h2>
          <ul>
            <li>
              <strong>Hospedagem e domínio.</strong> A gente configura os dois para o seu site entrar no ar.
            </li>
            <li>
              <strong>Taxas do meio de pagamento</strong>, em cada venda, no caso da loja online.
            </li>
          </ul>
        </div>
      </Secao>

      <Faq itens={PERGUNTAS} titulo="Dúvidas sobre preço" />

      <Secao id="outros-servicos" fundo="claro">
        <LinksRelacionados
          titulo="Veja também"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Criação de landing page", href: "/landing-page/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Portfólio", href: "/portfolio/" },
            { texto: "Diagnóstico grátis do seu site", href: "/diagnostico/" },
          ]}
        />
      </Secao>

      <ChamadaFinal
        subtitulo="Bora começar?"
        titulo="Quer saber quanto custa o seu?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis e o orçamento por escrito, sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero um orçamento grátis"
      />
    </PaginaInterna>
  );
}
