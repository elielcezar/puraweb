import type { Metadata } from "next";
import Cabecalho from "@/components/Diagnostico/Cabecalho";
import Diagnostico from "@/components/Diagnostico/Diagnostico";
import Footer from "@/components/Footer";

const TITLE = "Diagnóstico Grátis do Seu Site | Pura Web";
const DESCRIPTION =
  "Descubra em 1 minuto se o seu site está rápido, seguro e pronto para aparecer no Google. Análise grátis com o teste do Google e um relatório sem termos técnicos.";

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
  // Os relatórios (?id=...) são a mesma página: o Google fica só com esta
  alternates: { canonical: "/diagnostico/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/diagnostico/",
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

export default function DiagnosticoPage() {
  return (
    <div className="dg-pagina min-h-screen">
      <Cabecalho />
      <main>
        <Diagnostico />
      </main>
      <Footer />
    </div>
  );
}
