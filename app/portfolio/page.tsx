import type { Metadata } from "next";
import { SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { portfolioItems } from "@/lib/portfolio";
import {
  BotaoLink,
  BotaoWhatsapp,
  ChamadaFinal,
  LinksRelacionados,
  PaginaInterna,
  Secao,
  Topo,
} from "@/components/Paginas/blocos";
import { GradeProjetos } from "@/components/Paginas/Projetos";

/**
 * Portfólio (/portfolio/): todos os projetos de lib/portfolio.ts, com o texto
 * de cada um no HTML. É a base para páginas de projeto (/portfolio/<projeto>/)
 * no futuro, que podem sair da mesma lista com generateStaticParams.
 */

const CAMINHO = "/portfolio/";
const TITULO = "Portfólio: Sites, Landing Pages e Lojas Online | Pura Web";
const DESCRICAO =
  "Veja sites, landing pages, lojas online e sistemas que a Pura Web criou para marcas como Assaí, Fort Atacadista, Gazeta do Povo e McDonald's.";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Vi o portfólio da Pura Web e quero uma simulação do meu projeto.";

const jsonLd = [
  {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}${CAMINHO}#pagina`,
    url: `${SITE_URL}${CAMINHO}`,
    name: TITULO,
    description: DESCRICAO,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: portfolioItems.length,
      itemListElement: portfolioItems.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: item.title,
          genre: item.category,
          creator: { "@id": `${SITE_URL}/#empresa` },
          ...(item.link ? { url: item.link } : {}),
        },
      })),
    },
  },
  breadcrumbLd([{ nome: "Portfólio", caminho: CAMINHO }]),
];

export default function PortfolioPage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Portfólio"
        titulo={
          <>
            Projetos que <span className="lv-destaque">falam por nós</span>
          </>
        }
        abertura="Quase 20 anos criando sites, landing pages, lojas online e sistemas, de pequenas empresas a grandes marcas. Aqui estão alguns dos projetos e o que a gente fez em cada um."
      >
        <div className="pg-acoes">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero uma simulação grátis</BotaoWhatsapp>
          <BotaoLink href="/precos/">Ver preços e planos</BotaoLink>
        </div>
      </Topo>

      <Secao id="projetos" fundo="branco">
        <GradeProjetos itens={portfolioItems} tresColunas comoTitulo="h2" />
      </Secao>

      <Secao id="servicos" fundo="claro">
        <LinksRelacionados
          titulo="O que a gente faz"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Criação de landing page", href: "/landing-page/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Preços", href: "/precos/" },
          ]}
        />
      </Secao>

      <ChamadaFinal
        subtitulo="E o seu?"
        titulo="Vamos ver como o seu projeto pode ficar?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero uma simulação grátis"
      />
    </PaginaInterna>
  );
}
