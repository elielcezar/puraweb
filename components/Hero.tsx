import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL, asset } from "@/lib/contact";
import HeroStats from "./HeroStats";
import "./Hero.css";

/**
 * Hero com os elementos do elielcezar.com (título, texto, prints de projetos
 * em janela e números), na identidade da Pura Web: título, texto e números
 * na coluna da esquerda, prints na da direita.
 *
 * Sem animação de entrada no título: ele é o maior elemento da tela e precisa
 * aparecer sem esperar o JavaScript. Os prints entram em leque só com CSS
 * (Hero.css).
 */
export default function Hero() {
  return (
    <section id="topo" className="pw-hero">
      <div className="pw-hero-inner">
        <div className="pw-hero-copy">
          <h1 className="pw-hero-title">
            <span className="pw-hero-title-script">Você cuida do seu negócio</span>
            <span className="pw-hero-title-main">
              A gente cuida do seu <span className="pw-hero-accent">site</span>
            </span>
          </h1>

          <div className="pw-hero-text">
            <p className="pw-hero-lead">
              Há quase 20 anos ajudando nossos clientes e parceiros a vender mais. Criamos <strong>site, landing page e loja online</strong> para a sua empresa com o mesmo cuidado que já dedicamos a marcas como Assaí, McDonald&apos;s e Subway.
            </p>

            <div className="pw-hero-actions">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pw-btn pw-btn-primary">
                <FaWhatsapp size={22} aria-hidden />
                Orçamento pelo WhatsApp
              </a>
              <a href="#portfolio" className="pw-btn pw-btn-outline">
                Ver projetos
                <ArrowDown size={18} aria-hidden />
              </a>
            </div>
          </div>

          <HeroStats />
        </div>

        <figure className="pw-hero-visual" aria-hidden="true">
          <div className="pw-hero-window">
            <div className="pw-hero-window-bar">
              <span /><span /><span />
            </div>
            <Image
              src={asset("/portfolio/assai-thumb.webp")}
              alt="Site do Assaí Atacadista"
              width={900}
              height={639}
              priority
              sizes="(max-width: 1023px) 92vw, 42vw"
            />
          </div>
          <div className="pw-hero-window pw-hero-window-back">
            <div className="pw-hero-window-bar">
              <span /><span /><span />
            </div>
            <Image
              src={asset("/portfolio/fort-thumb.webp")}
              alt="Site do Fort Atacadista"
              width={900}
              height={639}
              sizes="(max-width: 1023px) 58vw, 26vw"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
