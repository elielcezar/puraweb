import type { MetadataRoute } from "next";

// Com output: 'export' o sitemap vira um arquivo estático (out/sitemap.xml)
export const dynamic = "force-static";

/** /modelos fica de fora: está fora de uso e marcada como noindex */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://puraweb.com.br",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://puraweb.com.br/diagnostico/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://puraweb.com.br/loja-virtual/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
