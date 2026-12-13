import { ArrowRight, Check, CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import { asset } from "@/lib/contact";
import "./DiagnosticoChamada.css";

const ITENS = [
  "Velocidade no celular e no computador",
  "Cadeado de segurança (HTTPS)",
  "Como o seu site aparece no Google",
  "Botão de WhatsApp e medição de visitas",
];

// Anel do relatório de exemplo: nota 42 de 100
const RAIO = 52;
const VOLTA = 2 * Math.PI * RAIO;

/**
 * Chamada da home para o diagnóstico grátis (/diagnostico), com o título e o
 * texto do topo da página do diagnóstico. Ao lado, um relatório de exemplo,
 * só ilustrativo (oculto para leitores de tela e no celular).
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
          <ul className="pw-dc-lista">
            {ITENS.map((item) => (
              <li key={item}>
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <a href={asset("/diagnostico/")} className="pw-btn pw-btn-primary pw-dc-botao">
            Fazer o diagnóstico grátis <ArrowRight size={20} aria-hidden />
          </a>
        </div>

        <figure className="pw-dc-exemplo" aria-hidden="true">
          <div className="pw-dc-cartao">
            <div className="pw-dc-cartao-topo">
              <div className="pw-dc-anel">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={RAIO} className="pw-dc-anel-fundo" />
                  <circle
                    cx="60"
                    cy="60"
                    r={RAIO}
                    className="pw-dc-anel-valor"
                    strokeDasharray={`${0.42 * VOLTA} ${VOLTA}`}
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <span>42</span>
              </div>
              <div>
                <p className="pw-dc-host">seusite.com.br</p>
                <p className="pw-dc-veredito">Lento no celular</p>
              </div>
            </div>
            <ul className="pw-dc-itens">
              <li className="is-bad">
                <CircleX /> Conteúdo leva 5,8 s para aparecer
              </li>
              <li className="is-warn">
                <TriangleAlert /> Sem botão de WhatsApp
              </li>
              <li className="is-ok">
                <CircleCheck /> Cadeado de segurança
              </li>
            </ul>
          </div>
          <figcaption>Exemplo de relatório</figcaption>
        </figure>
      </div>
    </section>
  );
}
