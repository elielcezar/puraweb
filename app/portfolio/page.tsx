import type { Metadata } from "next";
import { SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { portfolioItems } from "@/lib/portfolio";
import {
  BotaoLink,
  ChamadaFinal,
  PaginaInterna,
  Topo,
} from "@/components/Paginas/blocos";
import FormularioConversa from "@/components/FormularioConversa";
import Portfolio from "@/components/Portfolio/Portfolio";

/**
 * Portfólio (/portfolio/): o carrossel da home com todos os projetos de
 * lib/portfolio.ts e o texto de cada um no HTML. É a base para páginas de
 * projeto (/portfolio/<projeto>/) no futuro, que podem sair da mesma lista com
 * generateStaticParams.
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
        lateral={
          <FormularioConversa
            saudacao="Olá! Vi o portfólio da Pura Web."
            local="formulario-topo"
          />
        }
        titulo={
          <>
            Projetos que <span className="lv-destaque">falam por nós</span>
          </>
        }
        abertura="Quase 20 anos criando sites, landing pages, lojas online e sistemas, de pequenas empresas a grandes marcas. Aqui estão alguns dos projetos e o que a gente fez em cada um."
      >
        <div className="pg-acoes">
          <BotaoLink href="/precos/">Ver preços e planos</BotaoLink>
        </div>
      </Topo>

      <Portfolio />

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
