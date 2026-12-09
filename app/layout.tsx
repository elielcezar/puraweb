import type { Metadata } from "next";
import Script from 'next/script'
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import WhatsappTracking from "@/components/WhatsappTracking";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://puraweb.com.br'),
  title: "Sites Profissionais e Landing Pages | Pura Web Agência Digital",
  description: "Tenha um site ultra rápido para sua empresa por apenas R$ 490. Landing pages e sites institucionais otimizados para vendas. Pagamento facilitado em 12x!",
  keywords: "criação de sites, curitiba, landing page para empresas, agência web curitiba, desenvolvimento web profissional",
  authors: [{ name: "Pura Web" }],
  creator: "Pura Web",
  publisher: "Pura Web",

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  
  // Open Graph
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://puraweb.com.br/",
    title: "Sites Profissionais e Landing Pages | Pura Web Agência Digital",
    description: "Tenha um site ultra rápido para sua empresa por apenas R$ 490. Landing pages e sites institucionais otimizados para vendas. Pagamento facilitado em 12x!",
    siteName: "Pura Web",
    images: [
      {
        url: "/og-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Pura Web - Sites Profissionais e Landing Pages",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Sites Profissionais e Landing Pages | Pura Web Agência Digital",
    description: "Tenha um site ultra rápido para sua empresa por apenas R$ 490. Landing pages e sites institucionais otimizados para vendas. Pagamento facilitado em 12x!",
    images: ["/og-v2.jpg"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Pura Web",
  description: "Agência de Curitiba especializada em sites profissionais, landing pages e lojas virtuais para pequenas empresas.",
  url: "https://puraweb.com.br",
  logo: "https://puraweb.com.br/logo-color.png",
  image: "https://puraweb.com.br/og-v2.jpg",
  telephone: "+55-41-99963-1609",
  email: "contato@puraweb.com.br",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  areaServed: "BR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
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

