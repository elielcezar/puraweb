import type { Metadata } from "next";
import LojaVirtual from "@/components/LojaVirtual/LojaVirtual";
import Footer from "@/components/Footer";

const SITE_URL = "https://puraweb.com.br";
const TITLE = "Criação de Loja Online com Pagamento Único | Pura Web";
const DESCRIPTION =
  "Loja online com a sua marca, montada pela nossa equipe e no ar em 10 dias. Pagamento único, a partir de R$ 1.200. Peça sua simulação grátis.";

/** A mesma imagem de compartilhamento da home (app/layout.tsx) */
const OG_IMAGE = {
  url: "/og-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Pura Web: sites profissionais e landing pages",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Endereço oficial com barra, como o /diagnostico/ (ver public/.htaccess)
  alternates: { canonical: "/loja-virtual/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/loja-virtual/",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Pura Web",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * O serviço desta página, ligado à empresa descrita no layout (#empresa).
 * Preço mínimo, sem nota: avaliações publicadas pela própria empresa não
 * valem para o Google.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/loja-virtual/#servico`,
  name: "Criação de loja online",
  serviceType: "Criação de loja online",
  description: DESCRIPTION,
  url: `${SITE_URL}/loja-virtual/`,
  provider: { "@id": `${SITE_URL}/#empresa` },
  areaServed: { "@type": "Country", name: "Brasil" },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "1200",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 1200,
      priceCurrency: "BRL",
    },
  },
};

export default function LojaVirtualPage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <LojaVirtual />
      <Footer />
    </div>
  );
}
