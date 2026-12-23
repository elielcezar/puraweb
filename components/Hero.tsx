import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, Search } from "lucide-react";
import BotaoWa from "@/components/BotaoWa";
import { WHATSAPP_URL, asset } from "@/lib/contact";
import HeroStats from "./HeroStats";
import "./Hero.css";

/**
 * Hero com os elementos do elielcezar.com (título, texto, prints de projetos
 * em janela e números), na identidade da Pura Web: título, texto e números
 * na coluna da esquerda, prints na da direita.
 *
 * Abaixo dos números, os selos de parceiro Google e Meta. No fim do hero, em
 * largura total, um cartão que simula a pesquisa do cliente pelo nome da
 * empresa (ilustração, escondida dos leitores de tela).
 *
 * Sem animação de entrada no título: ele é o maior elemento da tela e precisa
 * aparecer sem esperar o JavaScript. Os prints entram em leque só com CSS
 * (Hero.css).
 */
const TITULO_PADRAO = (
  <>
    A gente cuida do seu <span className="pw-hero-accent">site</span>
  </>
);

const TEXTO_PADRAO = (
  <>
    Há quase 20 anos ajudando nossos clientes e parceiros a vender mais. Criamos <strong>site, landing page e loja online</strong> para a sua empresa com o mesmo cuidado que já dedicamos a marcas como Assaí, McDonald&apos;s e Subway.
  </>
);

/** Mesmo limite do @media que esconde os prints no celular (Hero.css) */
const NO_CELULAR = "(max-width: 767px)";
const COM_PRINTS = "(min-width: 768px)";
const PIXEL = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/**
 * Print de projeto do topo. No computador é a maior imagem da primeira tela e
 * baixa logo, com prioridade; no celular, onde os prints não aparecem, o
 * <picture> aponta para um pixel e nada é baixado.
 */
function Print({ arquivo, alt }: { arquivo: string; alt: string }) {
  const src = asset(`/portfolio/${arquivo}`);
  return (
    <>
      <link rel="preload" as="image" href={src} media={COM_PRINTS} fetchPriority="high" />
      <picture>
        <source media={NO_CELULAR} srcSet={PIXEL} />
        {/* eslint-disable-next-line @next/next/no-img-element -- o next/image não troca a imagem por tamanho de tela */}
        <img src={src} alt={alt} width={900} height={639} fetchPriority="high" decoding="async" />
      </picture>
    </>
  );
}

type Props = {
  id?: string;
  /** Subtítulo manuscrito em verde, acima do título */
  script?: string;
  /** Título principal; use <span className="pw-hero-accent"> para o destaque verde */
  titulo?: ReactNode;
  texto?: ReactNode;
  /** Conteúdo da coluna da direita no lugar dos prints e do botão de WhatsApp (ex.: FormularioConversa) */
  lateral?: ReactNode;
  /** `false` esconde no celular o cartão da pesquisa no Google ("O que ele encontra?") */
  buscaNoCelular?: boolean;
};

/** Sem props, é o hero da home. As páginas de serviço trocam só o título e o texto. */
export default function Hero({
  id = "topo",
  script = "Você cuida do seu negócio",
  titulo = TITULO_PADRAO,
  texto = TEXTO_PADRAO,
  lateral,
  buscaNoCelular = true,
}: Props) {
  return (
    <section id={id} className="pw-hero">
      <div className="pw-hero-inner">
        <div className="pw-hero-copy">
          <h1 className="pw-hero-title">
            <span className="pw-hero-title-script">{script}</span>
            <span className="pw-hero-title-main">{titulo}</span>
          </h1>

          <div className="pw-hero-text">
            <p className="pw-hero-lead">
              {texto}
            </p>

            <div className="pw-hero-actions">
              {!lateral && (
                <BotaoWa href={WHATSAPP_URL} className="pw-btn pw-btn-primary pw-hero-orcamento">
                  Orçamento pelo WhatsApp
                </BotaoWa>
              )}
              <a href="#portfolio" className="pw-btn pw-btn-outline">
                Ver projetos
                <ArrowDown size={18} aria-hidden />
              </a>
            </div>
          </div>

          <HeroStats />

          <div className="pw-hero-parceiros">
            <div className="pw-hero-selos">
              <span className="pw-hero-selo">
                <Image src={asset("/parceiro-google.png")} alt="Google Partner" width={166} height={72} />
              </span>
              <span className="pw-hero-selo">
                <Image src={asset("/parceiro-meta.png")} alt="Meta Business Partner" width={166} height={72} />
              </span>
            </div>
            <p className="pw-hero-parceiros-texto">
              <strong>Agência parceira Google e Meta</strong>
              Estratégia, design e tecnologia no mesmo time.
            </p>
          </div>
        </div>

        {lateral ?? (
          <figure className="pw-hero-visual" aria-hidden="true">
            <div className="pw-hero-window">
              <div className="pw-hero-window-bar">
                <span /><span /><span />
              </div>
              <Print arquivo="assai-thumb.webp" alt="Site do Assaí Atacadista" />
            </div>
            <div className="pw-hero-window pw-hero-window-back">
              <div className="pw-hero-window-bar">
                <span /><span /><span />
              </div>
              <Print arquivo="fort-thumb.webp" alt="Site do Fort Atacadista" />
            </div>
          </figure>
        )}

        <div className={buscaNoCelular ? "pw-hero-busca" : "pw-hero-busca pw-hero-busca-sem-celular"}>
          <p className="pw-hero-busca-texto">
            Antes de fechar negócio, o cliente pesquisa pelo nome da sua empresa no Google. Se ele fizer isso hoje,
            <strong className="pw-hero-busca-pergunta">
              O que ele encontra?
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 14 C 70 4, 160 2, 297 10" />
              </svg>
            </strong>
          </p>

          <div className="pw-serp" aria-hidden="true">
            <div className="pw-serp-barra">
              <Search size={18} />
              <span>sua empresa endereço</span>
              <i className="pw-serp-cursor" />
            </div>

            <div className="pw-serp-resultado">
              <span className="pw-serp-selo">Seu site aqui</span>
              <div className="pw-serp-topo">
                <span className="pw-serp-favicon">SE</span>
                <span className="pw-serp-url">suaempresa.com.br</span>
              </div>
              <p className="pw-serp-titulo">Sua Empresa | Tradição e qualidade desde 2008</p>
              <p className="pw-serp-desc">Conheça nossa história, nossos serviços e nossa equipe.</p>
              <p className="pw-serp-links">
                <span>Sobre nós</span>
                <span>Serviços</span>
                <span>Equipe</span>
                <span>Contato</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
