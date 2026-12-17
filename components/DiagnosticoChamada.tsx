import { ArrowRight } from "lucide-react";
import { asset } from "@/lib/contact";
import "./DiagnosticoChamada.css";

/**
 * Chamada da home para o diagnóstico grátis (/diagnostico), com o título e o
 * texto do topo da página do diagnóstico. Ao lado, uma imagem de exemplo do
 * relatório, só ilustrativa (alt vazio; oculta no celular).
 */
export default function DiagnosticoChamada() {
  return (
    <section id="diagnostico" className="pw-dc" aria-labelledby="pw-dc-titulo">
      <div className="pw-dc-inner">
        <div className="pw-dc-copy">
          <h2 id="pw-dc-titulo" className="pw-dc-titulo">
            Seu site está <span className="pw-dc-destaque">ajudando</span> a vender?
          </h2>
          <p className="pw-dc-texto">
            Em 1 minuto, a gente analisa o seu site do jeito que os clientes e o Google enxergam. Você recebe um
            relatório simples, sem termos técnicos, com o que está bom e o que dá para melhorar.
          </p>
          <a href={asset("/diagnostico/")} className="pw-btn pw-btn-primary pw-dc-botao">
            Fazer o diagnóstico grátis <ArrowRight size={20} aria-hidden />
          </a>
        </div>

        <img
          src={asset("/diagnostico.webp")}
          alt=""
          width={494}
          height={415}
          loading="lazy"
          decoding="async"
          className="pw-dc-exemplo"
        />
      </div>
    </section>
  );
}
