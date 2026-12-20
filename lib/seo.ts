import type { Metadata } from "next";

/**
 * Peças de SEO usadas pelas páginas internas (/criacao-de-sites/,
 * /landing-page/, /precos/, /portfolio/, /sobre/, /blog/, /privacidade/).
 * A home e as páginas mais antigas declaram os próprios metadados.
 */

export const SITE_URL = "https://puraweb.com.br";

/** A mesma imagem de compartilhamento da home (app/layout.tsx) */
export const OG_IMAGE = {
  url: "/og-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Pura Web: sites profissionais e landing pages",
};

/** Id da empresa no JSON-LD do layout: os dados das páginas apontam para ele */
export const EMPRESA_ID = `${SITE_URL}/#empresa`;

type OpcoesMetadata = {
  /** Título completo, com " | Pura Web" no fim (não há template no layout) */
  titulo: string;
  descricao: string;
  /** Endereço oficial, com barra no fim: "/precos/" */
  caminho: string;
  tipo?: "website" | "article";
  /** Só para artigos, em ISO: "2026-12-20" */
  publicadoEm?: string;
  modificadoEm?: string;
};

export function paginaMetadata({
  titulo,
  descricao,
  caminho,
  tipo = "website",
  publicadoEm,
  modificadoEm,
}: OpcoesMetadata): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: tipo,
      locale: "pt_BR",
      url: caminho,
      title: titulo,
      description: descricao,
      siteName: "Pura Web",
      images: [OG_IMAGE],
      ...(tipo === "article" && publicadoEm
        ? { publishedTime: publicadoEm, modifiedTime: modificadoEm ?? publicadoEm }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descricao,
      images: [OG_IMAGE],
    },
  };
}

/** JSON.stringify seguro para dentro de <script>: troca "<" para não fechar a tag */
export const jsonLdTexto = (dados: unknown) => JSON.stringify(dados).replace(/</g, "\\u003c");

/** Migalhas para o Google. A primeira é sempre a home; `caminho` com barra no fim */
export function breadcrumbLd(itens: { nome: string; caminho: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ nome: "Início", caminho: "/" }, ...itens].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nome,
      item: `${SITE_URL}${item.caminho === "/" ? "" : item.caminho}`,
    })),
  };
}

/** Um serviço da Pura Web, ligado à empresa do layout. Preço mínimo, nunca nota */
export function servicoLd({
  caminho,
  nome,
  descricao,
  precoMinimo,
}: {
  caminho: string;
  nome: string;
  descricao: string;
  precoMinimo?: number;
}) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${caminho}#servico`,
    name: nome,
    serviceType: nome,
    description: descricao,
    url: `${SITE_URL}${caminho}`,
    provider: { "@id": EMPRESA_ID },
    areaServed: [
      { "@type": "City", name: "Curitiba" },
      { "@type": "Country", name: "Brasil" },
    ],
    ...(precoMinimo
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: precoMinimo,
              priceCurrency: "BRL",
            },
          },
        }
      : {}),
  };
}
