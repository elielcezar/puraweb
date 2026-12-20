import type { Metadata } from "next";
import Script from 'next/script'
import { Inter, Just_Another_Hand, Oswald } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import WhatsappTracking from "@/components/WhatsappTracking";

const inter = Inter({ subsets: ["latin"] });

/**
 * Oswald (títulos) e Just Another Hand (subtítulos manuscritos) saem do
 * mesmo domínio do site, em vez dos @import do Google Fonts que ficavam no
 * começo do globals.css (3 pedidos em cadeia antes de qualquer texto
 * aparecer). Os estilos usam as variáveis abaixo: o nome da família que o
 * next/font gera tem um sufixo, então 'Oswald' escrito à mão não acharia a
 * fonte. Tailwind: font-oswald e font-pacifico (tailwind.config.ts).
 */
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const justAnotherHand = Just_Another_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

const SITE_URL = "https://puraweb.com.br";
const TITLE = "Sites Profissionais e Landing Pages | Pura Web Agência Digital";
const DESCRIPTION = "Sites profissionais a partir de R$ 490, em até 12x sem juros. Landing pages, sites institucionais e lojas online rápidos e feitos para vender.";

/** Imagem de compartilhamento (1200x630). Ao trocar a arte, troque também o
 *  nome do arquivo: WhatsApp e Facebook guardam a imagem pelo endereço. */
const OG_IMAGE = {
  url: "/og-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Pura Web: sites profissionais e landing pages",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Pura Web" }],
  creator: "Pura Web",
  publisher: "Pura Web",

  // O site responde em http/https e com/sem www: o canonical diz ao Google
  // qual é o endereço oficial (o .htaccess também redireciona)
  alternates: {
    canonical: "/",
  },

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Pura Web",
    images: [OG_IMAGE],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * Dados estruturados: o site (nome que o Google mostra no resultado) e o
 * serviço. Sem nota/avaliações: o Google não aceita avaliações publicadas pela
 * própria empresa sobre ela mesma.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Pura Web",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#empresa` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#empresa`,
      name: "Pura Web",
      description: "Agência de Curitiba especializada em sites profissionais, landing pages e lojas online para pequenas empresas.",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-color.png`,
      image: `${SITE_URL}${OG_IMAGE.url}`,
      telephone: "+55-41-99507-7950",
      email: "contato@puraweb.com.br",
      priceRange: "A partir de R$ 490",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Curitiba",
        addressRegion: "PR",
        addressCountry: "BR",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${oswald.variable} ${justAnotherHand.variable}`}>
      <head>
        {/* Dado estruturado */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2K60RR663P"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2K60RR663P');
            gtag('config', 'AW-1034915400');
          `}
        </Script>
        <WhatsappTracking />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

