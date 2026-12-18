import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  LayoutDashboard,
  MessageCircle,
  Package,
  ShoppingCart,
  Smartphone,
  Truck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { asset, whatsappLink } from "@/lib/contact";
import Header from "@/components/Header";
import HeroStats from "@/components/HeroStats";
import LojaDepoimentos from "./LojaDepoimentos";
import "./LojaVirtual.css";

/**
 * Página de loja online (/loja-online/; até 18/12/2026 era /loja-virtual/), destino do
 * grupo "Loja virtual" do Google Ads. No site, o termo é sempre "loja online". Uma ação só: pedir a simulação grátis pelo WhatsApp.
 *
 * Textos, oferta e o que falta confirmar: Marketing Digital/paginas/loja-virtual.md
 * Cores e tipografia: manual da marca v1.0 (verde com texto Noite nos botões,
 * subtítulo em Verde Pura no escuro e em Azul-aço no claro).
 *
 * Os cliques no WhatsApp viram `whatsapp_click` no GA4 (WhatsappTracking), com
 * o id de cada seção como `link_location`.
 */

/** A mensagem pronta diz no próprio WhatsApp que o contato veio desta página */
const WHATSAPP_LOJA = whatsappLink(
  "Olá! Vim pela página de loja online da Pura Web e quero uma simulação da minha loja."
);

const CTA_TEXTO = "Quero a simulação da minha loja";

function BotaoWhatsapp({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_LOJA}
      target="_blank"
      rel="noopener noreferrer"
      className={`lv-btn lv-btn-primary ${className}`}
    >
      <FaWhatsapp size={22} aria-hidden />
      {CTA_TEXTO}
    </a>
  );
}

/** Subtítulo manuscrito encostado no título, como pede o manual */
function Titulo({
  id,
  subtitulo,
  children,
  as: Tag = "h2",
}: {
  id?: string;
  subtitulo: string;
  children: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Tag id={id} className="lv-titulo">
      <span className="lv-subtitulo">{subtitulo}</span>
      <span className="lv-titulo-main">{children}</span>
    </Tag>
  );
}

/** Os argumentos da oferta, logo abaixo do preço no topo */
// Hospedagem e domínio são do cliente: "sem mensalidade" vale para a plataforma e para a Pura Web
const SELOS = ["Sem mensalidade de plataforma", "No ar em 10 dias", "12x sem juros no cartão"];

const ENTREGA = [
  {
    icon: Package,
    titulo: "Catálogo de produtos",
    texto: "Fotos, descrição e preço de cada produto, organizados por categoria.",
  },
  {
    icon: ShoppingCart,
    titulo: "Carrinho e pagamento",
    texto: "Receba pelo PagBank, Mercado Pago, Stone e outros meios de pagamento populares no Brasil.",
  },
  {
    icon: Truck,
    titulo: "Cálculo de frete",
    texto: "Correios, SuperFrete e outras opções, com o valor na tela antes de o cliente fechar o pedido.",
  },
  {
    icon: Smartphone,
    titulo: "Pronta para o celular",
    texto: "Pensada primeiro para a tela onde o seu cliente compra.",
  },
  {
    icon: MessageCircle,
    titulo: "WhatsApp e Facebook Business",
    texto: "Sua loja integrada com as 2 principais ferramentas sociais para vendas.",
  },
  {
    icon: LayoutDashboard,
    titulo: "Painel só seu",
    texto: "Cadastre produtos, mude preços e acompanhe os pedidos quando quiser, no painel do WooCommerce.",
  },
];

const PASSOS = [
  {
    titulo: "Você chama no WhatsApp",
    texto: "Conta o que vende, quantos produtos tem e como faz as entregas hoje.",
  },
  {
    titulo: "A gente faz uma simulação grátis",
    texto: "Você vê como a sua loja pode ficar, já com a sua marca e as suas cores. Sem compromisso.",
  },
  {
    titulo: "Aprovou? A gente monta tudo",
    texto: "Catálogo, pagamento, frete e domínio. Você só envia o logo, as fotos e as informações dos produtos.",
  },
  {
    titulo: "Em 10 dias, loja no ar",
    texto: "Você recebe a loja publicada, com o painel nas suas mãos e 90 dias de suporte grátis.",
  },
];


const LOJAS = [
  {
    nome: "Contravenção",
    categoria: "Bonés e acessórios",
    imagem: "/portfolio/contravencao-1.webp",
    largura: 1504,
    altura: 1128,
    texto:
      "Loja de bonés e acessórios de streetwear. Criamos o conceito da marca e programamos a loja, com vários meios de pagamento e integração com o Facebook.",
    link: "https://contravencao.com/",
  },
  {
    nome: "Psicodelia",
    categoria: "Camisetas e acessórios",
    imagem: "/portfolio/psicodelia-1.webp",
    largura: 1499,
    altura: 1114,
    texto:
      "Site de música eletrônica com loja de camisetas, canecas e acessórios. Fizemos a identidade visual, o layout e a loja em WordPress com WooCommerce.",
    link: "https://psicodelia.org/",
  },
];

const PERGUNTAS = [
  {
    pergunta: "Quanto custa uma loja online?",
    resposta:
      "A partir de R$ 1.200, em pagamento único, em até 12x sem juros no cartão. O valor final depende do que a sua loja precisa, e você recebe o orçamento junto com a simulação grátis.",
  },
  {
    pergunta: "Tem mensalidade?",
    resposta:
      "Da Pura Web e de plataforma, não: a criação da loja é paga uma vez só. Ficam por sua conta a hospedagem e o domínio, que a gente configura, e as taxas do meio de pagamento em cada venda.",
  },
  {
    pergunta: "Quanto tempo leva para a loja ficar pronta?",
    resposta:
      "10 dias, contados a partir de quando você envia o logo, as fotos e as informações dos produtos. Lojas com funcionalidades especiais podem levar mais, e o prazo vem no orçamento.",
  },
  {
    pergunta: "Preciso montar alguma coisa?",
    resposta:
      "Não. A gente monta tudo: catálogo, pagamento, frete, domínio e publicação. Você só envia o material dos produtos e aprova a simulação.",
  },
  {
    pergunta: "Depois de pronta, eu consigo cadastrar produtos sozinho?",
    resposta:
      "Sim. A loja é feita em WooCommerce, e o painel é todo seu: você cadastra produtos, muda preços e acompanha os pedidos. Nos primeiros 90 dias, o suporte é grátis.",
  },
  {
    pergunta: "Quais formas de pagamento e de frete a loja aceita?",
    resposta:
      "As mais usadas no Brasil: PagBank, Mercado Pago, Stone e outras. No frete, Correios, SuperFrete e outras opções. A gente deixa tudo configurado.",
  },
  {
    pergunta: "Minha loja tem algo diferente. Vocês fazem?",
    resposta:
      "Fazemos. Integrações especiais, venda de ingressos para eventos, produtos personalizados e até as fotos do catálogo. Esses itens entram no orçamento.",
  },
  {
    pergunta: "Vocês atendem fora de Curitiba?",
    resposta:
      "Sim. O atendimento é pelo WhatsApp, para todo o Brasil. Em Curitiba, também dá para conversar pessoalmente.",
  },
  {
    pergunta: "Dá para vender pelo Instagram também?",
    resposta:
      "Sim. A loja é integrada ao Facebook Business, que leva o catálogo para o Instagram, e o botão do WhatsApp fica sempre à vista para quem prefere comprar conversando.",
  },
];

export default function LojaVirtual() {
  return (
    <div className="lv">
      {/* O mesmo menu da home, com o item "Loja Pronta" */}
      <Header />

      <main>
        {/* 1. Topo */}
        <section id="lv-topo" className="lv-topo">
          <div className="lv-topo-inner">
            <div className="lv-topo-copy">
              <Titulo as="h1" subtitulo="Precisando vender?">
                A gente monta a sua <span className="lv-destaque">loja online</span>
              </Titulo>

              <p className="lv-abertura">
                Catálogo, carrinho, pagamento e frete configurados pela nossa equipe, com a sua marca e pronta para o
                celular.
              </p>

              <p className="lv-preco-topo">
                Lojas a partir de <strong>R$ 1.200,00</strong>
              </p>
              <ul className="lv-selos" aria-label="Condições">
                {SELOS.map((selo) => (
                  <li key={selo}>
                    <Check size={16} strokeWidth={3} aria-hidden />
                    {selo}
                  </li>
                ))}
              </ul>

              <div className="lv-acoes">
                <BotaoWhatsapp />
                <a href="#lv-lojas" className="lv-btn lv-btn-outline">
                  Ver lojas que criamos
                  <ArrowDown size={18} aria-hidden />
                </a>
              </div>

              <HeroStats />
            </div>

            <figure className="lv-topo-visual" aria-hidden="true">
              <Image
                src={asset("/portfolio/contravencao-1.webp")}
                alt=""
                width={1504}
                height={1128}
                priority
                sizes="(max-width: 1023px) 0px, 44vw"
                className="lv-topo-img lv-topo-img-frente"
              />
              <Image
                src={asset("/portfolio/psicodelia-1.webp")}
                alt=""
                width={1499}
                height={1114}
                sizes="(max-width: 1023px) 0px, 24vw"
                className="lv-topo-img lv-topo-img-tras"
              />
            </figure>
          </div>
        </section>

        {/* 2. Para quem é */}
        <section id="lv-para-quem" className="lv-secao lv-claro">
          <div className="lv-container lv-para-quem">
            <Titulo subtitulo="Para quem já vende">Sua loja, com a sua marca</Titulo>
            <div className="lv-para-quem-texto">
              <p>
                A loja online da Pura Web é para quem já tem produto e clientes e quer vender online sem depender só do
                Instagram ou do marketplace. No marketplace, o seu produto aparece ao lado do concorrente. Na sua loja, a
                vitrine é só sua.
              </p>
              <p className="lv-nota">
                Nas plataformas de assinatura, quem monta a loja é você, e a mensalidade da plataforma não para. Aqui a
                gente monta tudo, e a criação da loja você paga uma vez só.
              </p>
            </div>
          </div>
        </section>

        {/* 3. O que vem na loja */}
        <section id="lv-entrega" className="lv-secao lv-escuro">
          <div className="lv-container">
            <div className="lv-cabeca">
              <Titulo subtitulo="O que vem na sua loja">Pronta para receber pedidos</Titulo>
            </div>
            <ul className="lv-cartoes">
              {ENTREGA.map(({ icon: Icone, titulo, texto }) => (
                <li key={titulo} className="lv-cartao">
                  <span className="lv-cartao-icone" aria-hidden="true">
                    <Icone size={26} strokeWidth={2} />
                  </span>
                  <h3 className="lv-cartao-titulo">{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Como funciona */}
        <section id="lv-como-funciona" className="lv-secao lv-petroleo">
          <div className="lv-container">
            <div className="lv-cabeca">
              <Titulo subtitulo="Como funciona?">Do WhatsApp à loja no ar</Titulo>
            </div>
            <ol className="lv-passos">
              {PASSOS.map((passo, i) => (
                <li key={passo.titulo} className="lv-passo">
                  <span className="lv-passo-numero" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="lv-passo-titulo">{passo.titulo}</h3>
                  <p>{passo.texto}</p>
                </li>
              ))}
            </ol>
            <div className="lv-centro">
              <BotaoWhatsapp />
            </div>
          </div>
        </section>

        {/* 5. Lojas que criamos */}
        <section id="lv-lojas" className="lv-secao lv-branco">
          <div className="lv-container">
            <div className="lv-cabeca">
              <Titulo subtitulo="Lojas que criamos">Projetos que falam por nós</Titulo>
            </div>
            <div className="lv-lojas">
              {LOJAS.map((loja) => (
                <article key={loja.nome} className="lv-loja">
                  <Image
                    src={asset(loja.imagem)}
                    alt={`Telas da loja ${loja.nome}`}
                    width={loja.largura}
                    height={loja.altura}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="lv-loja-img"
                  />
                  <div className="lv-loja-texto">
                    <p className="lv-loja-categoria">{loja.categoria}</p>
                    <h3 className="lv-loja-nome">{loja.nome}</h3>
                    <p>{loja.texto}</p>
                    <a href={loja.link} target="_blank" rel="noopener noreferrer" className="lv-loja-link">
                      Ver a loja no ar <ArrowUpRight size={18} aria-hidden />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="lv-apoio">Também criamos sites para Assaí, McDonald&apos;s, Subway e Gazeta do Povo.</p>
          </div>
        </section>

        {/* 5b. Depoimentos: os mesmos da home, em carrossel de largura total */}
        <section id="lv-depoimentos" className="lv-secao lv-escuro">
          <div className="lv-container">
            <div className="lv-cabeca">
              <Titulo subtitulo="Centenas de clientes">O que dizem da Pura Web</Titulo>
            </div>
          </div>
          <LojaDepoimentos />
        </section>

        {/* 6. Preço */}
        <section
          id="lv-preco"
          className="lv-secao lv-verde"
          style={{ ["--lv-padrao" as string]: `url(${asset("/padrao-p.webp")})` }}
        >
          <div className="lv-container lv-preco">
            <Titulo subtitulo="Quanto custa?">Lojas a partir de R$ 1.200,00</Titulo>
            <p className="lv-preco-destaque">Pagamento único pela criação da loja, em 12x sem juros no cartão.</p>
            <p className="lv-preco-texto">
              O valor final depende do que a sua loja precisa: integrações especiais, venda de ingressos, produtos
              personalizados ou fotos de catálogo entram no orçamento.
            </p>
            <BotaoWhatsapp className="lv-btn-escuro" />
          </div>
        </section>

        {/* 7. Perguntas frequentes */}
        <section id="lv-faq" className="lv-secao lv-claro">
          <div className="lv-container lv-faq">
            <div>
              <Titulo subtitulo="Ficou com dúvida?">Perguntas frequentes</Titulo>
              <p className="lv-faq-intro">
                Não achou a sua pergunta? Chama no WhatsApp que a gente responde.
              </p>
            </div>
            <div className="lv-faq-lista">
              {PERGUNTAS.map((item, i) => (
                <details key={item.pergunta} className="lv-faq-item" open={i === 0}>
                  <summary>{item.pergunta}</summary>
                  <p>{item.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Chamada final */}
        <section id="lv-contato" className="lv-secao lv-escuro lv-final">
          <div className="lv-container lv-centro">
            <Titulo subtitulo="Bora começar?">Vamos ver como a sua loja pode ficar?</Titulo>
            <p className="lv-final-texto">
              Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Aprovou, em 10
              dias a sua loja está no ar.
            </p>
            <BotaoWhatsapp />
            <p className="lv-final-contato">(41) 99507-7950 · Atendimento presencial em Curitiba</p>
          </div>
        </section>
      </main>
    </div>
  );
}
