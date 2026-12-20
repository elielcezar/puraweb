'use client';
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/lib/contact";
import TracoCurvo from "@/components/TracoCurvo";

import { motion } from "framer-motion";

/**
 * Perguntas frequentes da home. Cada pergunta é um <details> nativo: as
 * respostas ficam todas no HTML da página (o Google e as IAs leem sem clicar
 * e sem rodar JavaScript), e abrir e fechar funciona até sem JavaScript.
 * Antes era o Accordion do Radix, que não monta a resposta enquanto fechada.
 */
const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Como funciona?",
    answer:
      "Basta nos chamar pelo WhatsApp. Nosso time de atendimento vai conhecer melhor seu negócio e o que você precisa para o seu site. Em seguida, vamos enviar o orçamento e sugestões de design que atendem suas necessidades, já fazendo uma rápida simulação de como ficaria o site com a sua marca e cores. Tudo isso de forma gratuita e sem compromisso.",
  },
  {
    question: "Quanto tempo leva para criar um site?",
    answer:
      "O prazo varia dependendo da complexidade de cada projeto. Sites institucionais simples geralmente ficam prontos entre 3 a 5 dias, enquanto projetos mais elaborados podem levar até 1 mês.",
  },
  {
    question: "E quanto custa?",
    answer: (
      <>
        A partir de <strong>R$490,00</strong> para projetos rápidos, e você pode parcelar em até 12x sem juros. Mas
        também desenvolvemos projetos altamente customizados, com as funcionalidades que você precisar e valor a
        combinar.
      </>
    ),
  },
  {
    question: "O site será responsivo (mobile)?",
    answer:
      "Sim! Todos os nossos sites são 100% responsivos, ou seja, se adaptam perfeitamente a qualquer dispositivo: celulares, tablets, notebooks e desktops. Isso é essencial para uma boa experiência do usuário e para o SEO.",
  },
  {
    question: "Posso fazer alterações depois?",
    answer:
      "Claro! Após a entrega, você pode solicitar ajustes e atualizações. Também oferecemos pacotes de manutenção mensal ou você pode contratar alterações pontuais no futuro conforme sua necessidade.",
  },
  {
    question: "O que está incluído no investimento?",
    answer:
      "Nosso pacote inclui: design personalizado, desenvolvimento responsivo, otimização para SEO, integração com WhatsApp, configuração de domínio e hospedagem, formulário de contato e treinamento básico para gerenciar o site.",
  },
  {
    question: "O site terá integração com redes sociais?",
    answer:
      "Sim! Integramos seu site com todas as redes sociais que você utiliza: Instagram, Facebook, WhatsApp, LinkedIn, YouTube e outras. Também podemos adicionar feed do Instagram e botões de compartilhamento.",
  },
  {
    question: "Como funciona o suporte após a entrega?",
    answer:
      "Oferecemos 30 dias de suporte gratuito após a entrega para ajustes e dúvidas. Após esse período, você pode contratar nosso plano de manutenção mensal ou solicitar suporte pontual quando precisar.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-slate-50 portrait:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start portrait:grid-cols-1">

          {/* Coluna Esquerda - Título e Texto */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:top-32"
          >
            <p className="mx-auto leading-none font-pacifico text-neongreen text-[4rem] portrait:text-[2.75rem] mb-[-20px] portrait:text-center">
                Perguntas
            </p>
            <h2 className="mb-0 mx-auto font-oswald text-[64px] md:text-[96px] leading-tight portrait:text-center" style={{ textShadow: '5px 5px 5px rgba(0, 0, 0, 0.15)', letterSpacing: '-3px' }}>
                Frequentes
            </h2>
            <TracoCurvo className="mb-5 portrait:mx-auto" />
            <p className="text-muted-foreground text-lg leading-relaxed portrait:text-center">
              Reunimos as principais dúvidas dos nossos clientes sobre criação de sites.
              Se você não encontrar a resposta que procura, entre em contato conosco pelo WhatsApp, será um prazer lhe atender.
            </p>

            {/* CTA WhatsApp */}
            <div className="mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wpp inline-flex bg-neongreen border-neongreen portrait:w-full shadow-xl"
              >
                <FaWhatsapp className="text-2xl" aria-hidden />
                <span>Quero fazer um teste GRÁTIS!</span>
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita - Perguntas e respostas */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group bg-white rounded-sm border border-border overflow-hidden shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-left transition-all duration-300 hover:bg-deepgray hover:text-white group-open:bg-deepgray group-open:text-white [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neongreen">
                  <span className="text-lg font-semibold pr-4 leading-tight">{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="px-6 pt-4 pb-6 text-base text-deepgray">{faq.answer}</div>
              </details>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
