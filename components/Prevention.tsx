'use client';
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/lib/contact";
import { motion } from "framer-motion";
import TracoCurvo from "@/components/TracoCurvo";

const Prevention = () => {
 

  return (
    <section className="pt-20 bg-background portrait:pt-12" data-wa-local="modelos">
      <div className="container mx-auto portrait:px-0">


        {/* Escolha do modelo + exemplos de sites */}
        <div className="relative">
          
          <div className="text-center mb-10">            
            <p className="mx-auto leading-none font-pacifico text-neongreen text-[4rem] portrait:text-[2.75rem] mb-[-20px] portrait:mb-[-10px]">
              Escolha o que mais combina com
            </p>
            <h2 className="mb-0 mx-auto font-oswald text-[96px] leading-tight portrait:text-[58px]" style={{ textShadow: '5px 5px 5px rgba(0, 0, 0, 0.15)', letterSpacing: '-3px' }}>
              a sua empresa
            </h2>
            <TracoCurvo className="mx-auto mb-5" />
            <p className="text-2xl text-deepgray max-w-3xl mx-auto portrait:text-xl portrait:px-4">
                Temos modelos prontos para todos os tipos de negócio, mas se você preferir, também <strong className="font-oswald uppercase">criamos seu site do zero</strong>.
              </p>
          </div>    

           {/* CTA WhatsApp */}
            <div className="flex justify-center gap-8 w-full max-w-[700px] mx-auto portrait:flex-col portrait:px-4">
              {/*<a  href="#" target="_blank" rel="noopener noreferrer" className="bg-transparent text-deepgray border-2 border-deepgray py-4 px-4 btn-wpp hover:bg-deepgray hover:text-white hover:border-deepgray transition-all duration-300 [box-shadow:0px_5px_5px_rgb(0_0_0_/_15%)]">
                <i className="fa-regular fa-pen-to-square text-2xl"></i>
                <span>Ver todos os modelos</span>
              </a>*/}

              <a  href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-transparent text-neongreen border-2 border-neongreen py-4 px-4 btn-wpp hover:bg-neongreen hover:text-white hover:border-neongreen shadow-xl transition-all duration-300">
                <FaWhatsapp className="text-2xl" aria-hidden />
                <span>Solicite uma simulação GRÁTIS!</span>
              </a>
            </div>      
        
            <div className="portrait:flex portrait:justify-center">
              <motion.div 
                className="overflow-hidden mt-28 landscape:hidden"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >            
                {/* lazy: sem ele o navegador baixa a imagem no começo da página, e as
                    duas versões (celular e computador) são baixadas em todo aparelho */}
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portfolios-mob.webp`}
                  alt="Exemplos de sites criados pela Pura Web"
                  width={375}
                  height={411}
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>

              <motion.div 
                className="overflow-hidden mt-28 portrait:hidden"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >            
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portfolios.webp`}
                  alt="Exemplos de sites criados pela Pura Web"
                  width={1579}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            </div>

            <img src="/splash.png" alt="" width={283} height={289} loading="lazy" decoding="async" className="w-full mx-auto absolute bottom-[-94px] left-[auto] right-[52px] max-w-[220px]" />
        </div>
      </div>
    </section>
  );
};

export default Prevention;
