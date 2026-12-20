import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";

// Com output: 'export' o sitemap vira um arquivo estático (out/sitemap.xml)
export const dynamic = "force-static";

/**
 * /modelos fica de fora: está fora de uso e marcada como noindex.
 *
 * `lastModified` é a data em que o conteúdo da página mudou de verdade, escrita
 * à mão: com new Date() todas as páginas ganhavam a data de cada build, e o
 * Google passa a ignorar um lastmod que não reflete mudança real. Ao mexer
 * numa página, atualize a data dela aqui. Os artigos do blog usam a data do
 * próprio artigo (lib/blog.ts).
 */
const SITE = "https://puraweb.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, lastModified: "2026-12-20", priority: 1 },
    { url: `${SITE}/criacao-de-sites/`, lastModified: "2026-12-20", priority: 0.9 },
    { url: `${SITE}/landing-page/`, lastModified: "2026-12-20", priority: 0.9 },
    { url: `${SITE}/loja-online/`, lastModified: "2026-12-20", priority: 0.9 },
    { url: `${SITE}/precos/`, lastModified: "2026-12-20", priority: 0.9 },
    { url: `${SITE}/portfolio/`, lastModified: "2026-12-20", priority: 0.7 },
    { url: `${SITE}/diagnostico/`, lastModified: "2026-12-20", priority: 0.8 },
    { url: `${SITE}/sobre/`, lastModified: "2026-12-20", priority: 0.6 },
    { url: `${SITE}/blog/`, lastModified: "2026-12-20", priority: 0.6 },
    ...posts.map((post) => ({
      url: `${SITE}/blog/${post.slug}/`,
      lastModified: post.atualizadoEm,
      priority: 0.6,
    })),
    { url: `${SITE}/privacidade/`, lastModified: "2026-12-20", priority: 0.3 },
  ];
}
