import { WHATSAPP_URL } from "@/lib/contact";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PointerIcon, BookImage, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const TITLE = "Modelos de Site | Pura Web Agência Digital";
const DESCRIPTION = "Escolha entre modelos de página validados para vender mais. A Pura Web adapta o modelo ao seu negócio e coloca o site no ar, configurado e otimizado.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Página fora de uso por enquanto: fica fora do Google e do sitemap, e não
  // herda o canonical da home
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://puraweb.com.br/modelos",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Pura Web",
    images: [
      {
        url: "/og-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Pura Web - Modelos de site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-v2.jpg"],
  },
};

const models = [
  { id: 1, name: "Modelo de site 1", image: "/modelos/modelo01.webp" },
  { id: 2, name: "Modelo de site 2", image: "/modelos/modelo02.webp" },
  { id: 3, name: "Modelo de site 3", image: "/modelos/modelo03.webp" },
  { id: 4, name: "Modelo de site 4", image: "/modelos/modelo04.webp" },
  { id: 5, name: "Modelo de site 5", image: "/modelos/modelo05.webp" },
  { id: 6, name: "Modelo de site 6", image: "/modelos/modelo01.webp" },
];

export default function ModelosPage() {  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        
        {/* Hero Section */}
        <section className="pt-44 pb-20 relative bg-gradient-to-r from-[var(--darkblue)] via-[var(--deepblue)] to-[var(--blue)] text-white portrait:py-16 portrait:pt-28" style={{ background: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/parallax-bottom2.jpg) no-repeat bottom left; background-size: cover; background-attachment: fixed` }}>
          <div className="container mx-auto px-4">

          <div className="text-center mb-32">            
            <h3 className="mx-auto leading-none font-pacifico text-neongreen text-[4rem] portrait:text-[2.75rem] mb-[-20px]">
              Páginas validadas para você
            </h3>
            <h2 className="mb-6 mx-auto font-oswald text-[96px] leading-tight text-white" style={{ textShadow: '5px 5px 5px rgba(0, 0, 0, 0.15)', letterSpacing: '-3px' }}>
              VENDER MUITO MAIS
            </h2>
            <div className="h-1 w-24 bg-neongreen mx-auto mb-6 rounded" />           
          </div>         

            <div className="flex gap-12 mt-10 mb-20 text-center text-white text-md font-semibold">
                <p className="flex-1 flex flex-col items-center justify-center max-w-[380px] mx-auto">                                    
                  <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-neongreen rounded-full mt-[-70px] relative z-10">
                    <PointerIcon className="w-10 h-10 text-white" />
                  </div>
                  <span><strong className="text-neongreen text-3xl text-oswald">1.</strong> Você escolhe os modelos que fazem mais sentido para o seu negócio</span>
                </p>
                <p className="flex-1 flex flex-col items-center justify-center max-w-[380px] mx-auto">                  
                  <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-neongreen rounded-full mt-[-70px] relative z-10">
                    <BookImage className="w-10 h-10 text-white" />
                  </div>
                  <span><strong className="text-neongreen text-3xl text-oswald">2.</strong> Nós fazemos as adaptações necessárias e criamos um projeto personalizado para você</span>
                </p>
                <p className="flex-1 flex flex-col items-center justify-center max-w-[380px] mx-auto">                  
                  <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-neongreen rounded-full mt-[-70px] relative z-10">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                  <span><strong className="text-neongreen text-3xl text-oswald">3.</strong> Nós colocamos no ar configurado e otimizado para você começar a vender</span>
                </p>
              </div>          
            </div>      

           {/* CTA WhatsApp */}
            <div className="flex justify-center gap-8 w-full max-w-[700px] mx-auto mt-10">             
              <a  href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="py-4 px-8 btn-wpp bg-transparent border-3 border-neongreen hover:text-white hover:bg-neongreen hover:border-neongreen shadow-[0px_5px_25px_rgb(23_207_198_/_50%)] transition-all duration-300 hover:bg-neongreen/90">
                <FaWhatsapp className="text-2xl" aria-hidden />
                <span>Solicite uma simulação GRÁTIS!</span>
              </a>

            </div>          
        </section>     

        <section className="py-20 text-center">
          <div className="w-full max-w-[90%] mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {models.map((model) => (
                <div key={model.id}>
                  <img src={model.image} alt={model.name} className="w-full h-full object-cover shadow-xl" />
                </div>
              ))}
            </div>
          </div>
        </section>
        
      </main>

      <Footer />
    </div>
  );
}

