import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE, SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { dataPorExtenso, postPorSlug, posts } from "@/lib/blog";
import {
  ChamadaFinal,
  LinksRelacionados,
  Migalhas,
  PaginaInterna,
  Secao,
  Topo,
} from "@/components/Paginas/blocos";
import { CorpoArtigo } from "@/components/Paginas/Texto";

/**
 * Artigo do blog (/blog/<slug>/). Um HTML estático por artigo de lib/blog.ts.
 * Com `output: 'export'` só valem os endereços listados em generateStaticParams.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postPorSlug(slug);
  if (!post) return {};
  return paginaMetadata({
    titulo: `${post.titulo} | Pura Web`,
    descricao: post.descricao,
    caminho: `/blog/${post.slug}/`,
    tipo: "article",
    publicadoEm: post.publicadoEm,
    modificadoEm: post.atualizadoEm,
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postPorSlug(slug);
  if (!post) notFound();

  const caminho = `/blog/${post.slug}/`;
  const mensagem = `Olá! Li o artigo "${post.titulo}" no blog da Pura Web e quero uma simulação do meu site.`;

  const jsonLd = [
    {
      "@type": "Article",
      "@id": `${SITE_URL}${caminho}#artigo`,
      headline: post.titulo,
      description: post.descricao,
      url: `${SITE_URL}${caminho}`,
      mainEntityOfPage: `${SITE_URL}${caminho}`,
      datePublished: post.publicadoEm,
      dateModified: post.atualizadoEm,
      inLanguage: "pt-BR",
      image: `${SITE_URL}${OG_IMAGE.url}`,
      // Hoje assina a empresa. Quando houver uma pessoa responsável, troque por
      // { "@type": "Person", name, url, sameAs } (ver a análise de SEO, C3)
      author: { "@id": `${SITE_URL}/#empresa` },
      publisher: { "@id": `${SITE_URL}/#empresa` },
    },
    breadcrumbLd([
      { nome: "Blog", caminho: "/blog/" },
      { nome: post.titulo, caminho },
    ]),
  ];

  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        antes={<Migalhas itens={[{ nome: "Blog", caminho: "/blog/" }, { nome: post.titulo }]} />}
        subtitulo={post.categoria}
        titulo={post.titulo}
        abertura={post.resumo}
        menor
      />

      <Secao id="artigo" fundo="branco" estreita>
        <p className="pg-post-assinatura">
          Por Equipe Pura Web · Publicado em {dataPorExtenso(post.publicadoEm)}
          {post.atualizadoEm !== post.publicadoEm && <> · Atualizado em {dataPorExtenso(post.atualizadoEm)}</>} ·{" "}
          {post.tempoLeitura}
        </p>
        <article className="pg-prosa">
          <CorpoArtigo blocos={post.corpo} />
        </article>
        <LinksRelacionados
          titulo="Continue lendo"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Criação de landing page", href: "/landing-page/" },
            { texto: "Preços", href: "/precos/" },
            { texto: "Todos os artigos", href: "/blog/" },
          ]}
        />
      </Secao>

      <ChamadaFinal
        subtitulo="Bora começar?"
        titulo="Quer ver como o seu site pode ficar?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={mensagem}
        botao="Quero a simulação do meu site"
      />
    </PaginaInterna>
  );
}
