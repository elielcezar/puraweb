import type { Metadata } from "next";
import { Eye, Hammer, Timer } from "lucide-react";
import { EMPRESA_ID, SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import {
  Cabeca,
  Cartoes,
  ChamadaFinal,
  PaginaInterna,
  Secao,
  Topo,
} from "@/components/Paginas/blocos";
import BrandsCarousel from "@/components/BrandsCarousel";
import FormularioConversa from "@/components/FormularioConversa";
import WhyChooseUs from "@/components/WhyChooseUs";

/**
 * Sobre a Pura Web (/sobre/). Só afirma o que já está publicado no site ou no
 * contexto de produto (Marketing Digital/.agents/product-marketing.md).
 *
 * Falta de propósito, para preencher com o dono: quem assina o site (nome,
 * foto, LinkedIn), ano de fundação, endereço (se for público) e os perfis da
 * empresa para o `sameAs` do JSON-LD (app/layout.tsx). O Google e as IAs
 * valorizam uma pessoa de verdade por trás da empresa.
 */

const CAMINHO = "/sobre/";
const TITULO = "Sobre a Pura Web | Agência de Criação de Sites em Curitiba";
const DESCRICAO =
  "Agência de Curitiba com quase 20 anos criando sites, landing pages e lojas online. Mais de 350 clientes atendidos, de pequenas empresas a grandes marcas.";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Vim pela página Sobre da Pura Web e gostaria de conversar.";

const JEITO = [
  {
    icon: Eye,
    titulo: "Você vê antes de pagar",
    texto: "A simulação grátis mostra o site com a sua marca e as suas cores antes de você fechar.",
  },
  {
    icon: Timer,
    titulo: "Prazo combinado",
    texto: "O prazo vem no orçamento, por escrito, antes de você decidir.",
  },
  {
    icon: Hammer,
    titulo: "A gente faz tudo",
    texto: "Design, textos, imagens, domínio e configurações. Você não precisa aprender nenhuma plataforma.",
  },
];

const jsonLd = [
  {
    "@type": "AboutPage",
    "@id": `${SITE_URL}${CAMINHO}#pagina`,
    url: `${SITE_URL}${CAMINHO}`,
    name: TITULO,
    description: DESCRICAO,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": EMPRESA_ID },
  },
  breadcrumbLd([{ nome: "Sobre", caminho: CAMINHO }]),
];

export default function SobrePage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Quem somos"
        lateral={
          <FormularioConversa
            saudacao="Olá! Vim pela página Sobre da Pura Web."
            local="formulario-topo"
          />
        }
        titulo={
          <>
            Há 20 anos ajudando nossos parceiros a <span className="lv-destaque">vender mais</span>
          </>
        }
        abertura="Você cuida do seu negócio. A gente cuida do seu site."
      />

      <WhyChooseUs />

      <Secao id="numeros" fundo="escuro">
        <Cabeca subtitulo="Em números">Quase 20 anos de estrada</Cabeca>
        <ul className="pg-numeros">
          <li>
            <strong>Quase 20</strong>
            <span>anos criando sites</span>
          </li>
          <li>
            <strong>350+</strong>
            <span>clientes atendidos</span>
          </li>
          <li>
            <strong>Curitiba</strong>
            <span>atendimento presencial e no Brasil todo pelo WhatsApp</span>
          </li>
        </ul>
      </Secao>

      <Secao id="jeito-de-trabalhar" fundo="petroleo">
        <Cabeca subtitulo="Como a gente trabalha">O que você pode esperar</Cabeca>
        <Cartoes itens={JEITO} />
      </Secao>

      <BrandsCarousel />

      <ChamadaFinal
        subtitulo="Vamos conversar?"
        titulo="Conte o que o seu negócio precisa"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Falar no WhatsApp"
      />
    </PaginaInterna>
  );
}
