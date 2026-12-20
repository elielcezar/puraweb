import type { Metadata } from "next";
import { asset } from "@/lib/contact";
import { SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { dataPorExtenso, posts } from "@/lib/blog";
import {
  ChamadaFinal,
  LinksRelacionados,
  PaginaInterna,
  Secao,
  Topo,
} from "@/components/Paginas/blocos";

/**
 * Lista do blog (/blog/). Os artigos ficam em lib/blog.ts. Com poucos artigos a
 * página é fina: a análise de SEO recomenda 1 artigo por quinzena em vez de
 * vários de uma vez e nenhum depois.
 */

const CAMINHO = "/blog/";
const TITULO = "Blog da Pura Web: Sites, Landing Pages e Lojas Online";
const DESCRICAO =
  "Artigos para quem quer ter um site ou uma loja online: o que é, quanto custa, como escolher e o que não pode faltar. Escritos pela equipe da Pura Web.";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Li o blog da Pura Web e quero uma simulação do meu site.";

const jsonLd = [
  {
    "@type": "Blog",
    "@id": `${SITE_URL}${CAMINHO}#blog`,
    url: `${SITE_URL}${CAMINHO}`,
    name: "Blog da Pura Web",
    description: DESCRICAO,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#empresa` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.titulo,
      url: `${SITE_URL}/blog/${post.slug}/`,
      datePublished: post.publicadoEm,
      dateModified: post.atualizadoEm,
    })),
  },
  breadcrumbLd([{ nome: "Blog", caminho: CAMINHO }]),
];

export default function BlogPage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Blog"
        titulo={
          <>
            Guias para quem vai ter um <span className="lv-destaque">site</span>
          </>
        }
        abertura="Respostas diretas sobre sites, landing pages e lojas online: o que são, quanto custam e o que não pode faltar."
      />

      <Secao id="artigos" fundo="claro">
        <ul className="pg-posts">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className="pg-post">
                <p className="pg-post-meta">
                  {post.categoria} · {dataPorExtenso(post.publicadoEm)} · {post.tempoLeitura}
                </p>
                <h2>{post.titulo}</h2>
                <p>{post.resumo}</p>
                <a href={asset(`/blog/${post.slug}/`)} className="pg-post-link">
                  Ler o artigo
                </a>
              </article>
            </li>
          ))}
        </ul>

        <LinksRelacionados
          titulo="Quer ir direto ao assunto?"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Criação de landing page", href: "/landing-page/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Preços", href: "/precos/" },
          ]}
        />
      </Secao>

      <ChamadaFinal
        subtitulo="Bora começar?"
        titulo="Prefere ver o seu site pronto?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero a simulação do meu site"
      />
    </PaginaInterna>
  );
}
