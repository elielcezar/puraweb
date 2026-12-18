import Image from "next/image";
import { Star } from "lucide-react";
import { asset } from "@/lib/contact";
import "./Hero.css";

/**
 * Números do topo (clientes atendidos e avaliação), usados no hero da home e
 * no da página de loja online. Estilos em Hero.css (.pw-hero-stats).
 */
export default function HeroStats() {
  return (
    <div className="pw-hero-stats">
      <div className="pw-hero-stat">
        <span className="pw-hero-stat-value">350+</span>
        <span className="pw-hero-stat-label">Clientes atendidos</span>
      </div>
      <div className="pw-hero-stat">
        <div className="pw-hero-stat-rating-row">
          <Image src={asset("/people.png")} alt="" width={108} height={50} className="pw-hero-stat-people" />
          <span className="pw-hero-stat-value">
            4,8<span className="pw-hero-stat-small">/5</span>
          </span>
          <span className="pw-hero-stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
        </div>
        <span className="pw-hero-stat-label">Avaliação dos clientes</span>
      </div>
    </div>
  );
}
