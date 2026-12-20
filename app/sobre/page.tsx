import type { Metadata } from "next";
import { BadgeDollarSign, Eye, Hammer, Mail, Phone, Timer } from "lucide-react";
import { asset } from "@/lib/contact";
import { EMPRESA_ID, SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import {
  Cabeca,
  Cartoes,
  ChamadaFinal,
  LinksRelacionados,
  PaginaInterna,
  Secao,
  Titulo,
  Topo,
} from "@/components/Paginas/blocos";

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
    icon: BadgeDollarSign,
    titulo: "Preço dito na cara",
    texto: "Os preços estão publicados no site. Você sabe quanto custa antes de chamar.",
  },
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
        titulo={
          <>
            Agência de Curitiba, quase 20 anos de <span className="lv-destaque">sites</span>
          </>
        }
        abertura="Você cuida do seu negócio. A gente cuida do seu site."
      />

      <Secao id="quem-somos" fundo="claro">
        <div className="lv-para-quem">
          <Titulo subtitulo="Em poucas palavras">Sites que ajudam a vender</Titulo>
          <div className="lv-para-quem-texto">
            <p>
              A Pura Web é uma agência de Curitiba que cria sites, landing pages e lojas online para empresas de todos os
              tamanhos. Há quase 20 anos a gente ajuda clientes e parceiros a vender mais pela internet, e já atendeu mais
              de 350 clientes.
            </p>
            <p>
              O cuidado é o mesmo para uma empresa pequena e para marcas como Assaí, McDonald&apos;s e Subway. Somos
              agência parceira do Google e da Meta.
            </p>
          </div>
        </div>
      </Secao>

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

      <Secao id="clientes" fundo="branco" estreita>
        <div className="pg-prosa">
          <h2>Para quem a gente já trabalhou</h2>
          <p>
            Criamos sites e sistemas para Assaí, Fort Atacadista, McDonald&apos;s, Subway e Gazeta do Povo, e também para
            escritórios, lojas e pequenos negócios. Veja o que foi feito em cada projeto no{" "}
            <a href={asset("/portfolio/")}>portfólio</a>.
          </p>

          <h2>Onde a gente atende</h2>
          <p>
            O atendimento é pelo WhatsApp, para todo o Brasil. Em Curitiba, também dá para conversar pessoalmente.
          </p>
          <ul>
            <li>
              <Phone size={18} aria-hidden style={{ display: "inline", verticalAlign: "-3px", marginRight: 8 }} />
              <a href="tel:+5541995077950">(41) 99507-7950</a>
            </li>
            <li>
              <Mail size={18} aria-hidden style={{ display: "inline", verticalAlign: "-3px", marginRight: 8 }} />
              <a href="mailto:contato@puraweb.com.br">contato@puraweb.com.br</a>
            </li>
          </ul>
          <p>
            Para saber como tratamos os seus dados, leia a{" "}
            <a href={asset("/privacidade/")}>Política de Privacidade</a>.
          </p>
        </div>
        <LinksRelacionados
          titulo="Conheça os serviços"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Criação de landing page", href: "/landing-page/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Preços", href: "/precos/" },
          ]}
        />
      </Secao>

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
