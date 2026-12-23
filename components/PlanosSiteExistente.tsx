import BotaoWa from "@/components/BotaoWa";
import { PLANOS_SITE_EXISTENTE } from "@/components/Planos";
import { asset, whatsappLink } from "@/lib/contact";
import "./PlanosSiteExistente.css";

/**
 * Para quem já tem site: o diagnóstico grátis de um lado e os dois planos pagos
 * do outro. Nomes, preços e itens vêm de components/Planos.tsx.
 *
 * `local` é o começo do nome do clique no rastreio (link_location no GA4).
 */
export default function PlanosSiteExistente({ local = "plano" }: { local?: string }) {
  return (
    <section id="planos-site-existente" className="pw-te" aria-labelledby="pw-te-titulo">
      <div className="pw-te-inner">
        <div className="pw-te-diag">
          <h2 id="pw-te-titulo" className="pw-te-titulo">
            <span className="pw-te-script">Para você que </span>
            <span className="pw-te-titulo-main">já tem um site</span>
          </h2>
          <p className="pw-te-texto">
            Comece pelo diagnóstico grátis. Em 1 minuto, você recebe um relatório simples com o que está bom e o que dá
            para melhorar.
          </p>
          <a href={asset("/diagnostico/")} className="pw-te-botao">
            Fazer o diagnóstico grátis
          </a>
        </div>

        <div className="pw-te-planos">
          {PLANOS_SITE_EXISTENTE.map(({ slug, nome, de, por, sufixo, itens }) => (
            <article key={slug} className="pw-te-plano">
              <h3>{nome}</h3>
              <p className="pw-te-preco">
                <span className="sr-only">De </span>
                <s>{de}</s>
                <span className="sr-only"> por </span>
                <span className="pw-te-valor">
                  <small>R$</small> {por}
                  <small className="pw-te-sufixo">{sufixo}</small>
                </span>
              </p>
              <ul>
                {itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <BotaoWa
                href={whatsappLink(
                  `Olá! Vim pelo site da Pura Web e tenho interesse no plano ${nome.replace(/^Plano /, "")}.`
                )}
                data-wa-local={`${local}-${slug}`}
                className="pw-te-botao"
              >
                Quero este plano
              </BotaoWa>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
