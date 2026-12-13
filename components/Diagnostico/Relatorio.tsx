'use client';

import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { CircleCheck, CircleX, Gauge, Link2, Monitor, RotateCcw, Smartphone, TriangleAlert, type LucideIcon } from "lucide-react";
import { segundos, type Nivel, type Relatorio as RelatorioDados, type Velocidade } from "@/lib/diagnostico";
import { whatsappLink } from "@/lib/contact";

const ICONES: Record<Nivel, LucideIcon> = {
  ok: CircleCheck,
  warn: TriangleAlert,
  bad: CircleX,
};

// Lido antes do título de cada item por quem usa leitor de tela
const ROTULOS: Record<Nivel, string> = { ok: "Em ordem", warn: "Atenção", bad: "Problema" };

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

const semWww = (host: string) => host.replace(/^www\./, "");

export default function Relatorio({ relatorio, onNovo }: { relatorio: RelatorioDados; onNovo: () => void }) {
  const { site, summary, speed, images } = relatorio;
  const checks = relatorio.checks ?? [];
  const oportunidades = relatorio.opportunities ?? [];
  const notas = relatorio.notes ?? [];
  const filme = images?.filmstrip ?? [];
  const host = semWww(site.host);
  const temVelocidade = Boolean(speed?.mobile || speed?.desktop);
  const temPendencias = Boolean(summary && (summary.bad > 0 || summary.warn > 0));

  // Só existe no navegador: o relatório nunca é montado no build estático
  const link = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(relatorio.id)}`;
  const mensagem = temPendencias
    ? `Olá! Fiz o diagnóstico grátis do site ${host} e quero ajuda para resolver o que apareceu. Relatório: ${link}`
    : `Olá! Fiz o diagnóstico grátis do site ${host} e quero saber o que mais dá para melhorar. Relatório: ${link}`;
  const linkWhatsapp = whatsappLink(mensagem);

  const data = new Date(relatorio.finishedAt || relatorio.createdAt).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const anterior = document.title;
    document.title = `Diagnóstico de ${host} | Pura Web`;
    return () => {
      document.title = anterior;
    };
  }, [host]);

  return (
    <>
      <section className="dg-topo" aria-labelledby="dg-relatorio-titulo">
        <div className="dg-topo-inner dg-topo-relatorio">
          <div className="dg-copy">
            <div>
              <h1 id="dg-relatorio-titulo" className="dg-host">
                {host}
              </h1>
              <p className="dg-data">Diagnóstico feito em {data}</p>
            </div>

            {summary && (
              <>
                <p className="dg-manchete">{summary.headline}</p>
                <ul className="dg-contagem" aria-label="Resumo">
                  {summary.bad > 0 && (
                    <li className="is-bad">
                      <CircleX aria-hidden /> {plural(summary.bad, "problema", "problemas")}
                    </li>
                  )}
                  {summary.warn > 0 && (
                    <li className="is-warn">
                      <TriangleAlert aria-hidden /> {plural(summary.warn, "ponto de atenção", "pontos de atenção")}
                    </li>
                  )}
                  {summary.ok > 0 && (
                    <li className="is-ok">
                      <CircleCheck aria-hidden /> {plural(summary.ok, "item em ordem", "itens em ordem")}
                    </li>
                  )}
                </ul>
              </>
            )}

            <div className="dg-acoes" data-wa-local="diagnostico-relatorio-topo">
              <a href={linkWhatsapp} target="_blank" rel="noopener noreferrer" className="pw-btn pw-btn-primary">
                <FaWhatsapp size={22} aria-hidden />
                {temPendencias ? "Quero ajuda para resolver" : "Falar com a Pura Web"}
              </a>
            </div>
          </div>

          {images?.screenshot && (
            <figure className="dg-celular">
              <div className="dg-celular-tela">
                <img src={images.screenshot} alt={`Página inicial de ${host} vista no celular`} />
              </div>
              <figcaption>Assim o Google vê o seu site no celular</figcaption>
            </figure>
          )}
        </div>
      </section>

      {temVelocidade && (
        <section className="dg-secao" aria-labelledby="dg-velocidade">
          <div className="dg-container">
            <h2 id="dg-velocidade" className="dg-h2">
              Velocidade
            </h2>
            <p className="dg-secao-sub">
              Medida com o teste oficial do Google (PageSpeed Insights). A nota vai de 0 a 100: acima de 90 é rápido.
            </p>

            <div className="dg-velocidades">
              <CartaoVelocidade titulo="No celular" Icone={Smartphone} dados={speed?.mobile ?? null} />
              <CartaoVelocidade titulo="No computador" Icone={Monitor} dados={speed?.desktop ?? null} />
            </div>

            {filme.length > 1 && (
              <div className="dg-filme">
                <h3 className="dg-h3">Como o site vai aparecendo no celular</h3>
                <ol aria-label="Quadros do carregamento no celular">
                  {filme.map((quadro) => (
                    <li key={quadro.ms}>
                      <img src={quadro.img} alt="" />
                      <span>{segundos(quadro.ms)} s</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="dg-secao dg-secao-clara" aria-labelledby="dg-conferimos">
        <div className="dg-container">
          <h2 id="dg-conferimos" className="dg-h2">
            O que conferimos
          </h2>
          <ul className="dg-itens">
            {checks.map((item) => {
              const Icone = ICONES[item.level];
              return (
                <li key={item.id} className={`dg-item is-${item.level}`}>
                  <Icone className="dg-item-icone" aria-hidden />
                  <div>
                    <h3 className="dg-item-titulo">
                      <span className="sr-only">{ROTULOS[item.level]}: </span>
                      {item.title}
                    </h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          {notas.map((nota) => (
            <p key={nota} className="dg-observacao">
              {nota}
            </p>
          ))}
        </div>
      </section>

      {oportunidades.length > 0 && (
        <section className="dg-secao" aria-labelledby="dg-pesa">
          <div className="dg-container">
            <h2 id="dg-pesa" className="dg-h2">
              O que mais pesa na velocidade
            </h2>
            <p className="dg-secao-sub">Os pontos que o teste do Google apontou como os que mais atrasam o seu site.</p>
            <ol className="dg-oportunidades">
              {oportunidades.map((item) => (
                <li key={item.key}>
                  <h3 className="dg-h3">{item.title}</h3>
                  <p>{item.text}</p>
                  {item.savingsMs >= 500 && (
                    <p className="dg-ganho">
                      <Gauge size={18} aria-hidden /> Pode deixar o site até {segundos(item.savingsMs)} s mais rápido
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="dg-cta" aria-labelledby="dg-cta-titulo">
        <div className="dg-container dg-cta-inner">
          <div>
            <h2 id="dg-cta-titulo" className="dg-cta-titulo">
              {temPendencias ? "Quer ajuda para resolver?" : "Quer ir além?"}
            </h2>
            <p className="dg-cta-texto">
              {temPendencias
                ? "A Pura Web cuida de sites há quase 20 anos. Chame a gente no WhatsApp: explicamos, sem compromisso, o que dá para fazer no seu."
                : "Um site rápido e bem configurado é o começo. Chame a gente no WhatsApp para conversar sobre como ele pode trazer mais clientes."}
            </p>
          </div>
          <div className="dg-cta-acoes">
            <a
              href={linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="pw-btn dg-btn-escuro"
              data-wa-local="diagnostico-relatorio"
            >
              <FaWhatsapp size={22} aria-hidden /> Falar no WhatsApp
            </a>
            <BotaoCopiar link={link} />
            <button type="button" className="dg-btn-texto" onClick={onNovo}>
              <RotateCcw size={18} aria-hidden /> Fazer outro diagnóstico
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function CartaoVelocidade({
  titulo,
  Icone,
  dados,
}: {
  titulo: string;
  Icone: LucideIcon;
  dados: Velocidade | null;
}) {
  const raio = 52;
  const volta = 2 * Math.PI * raio;
  const preenchido = dados ? (Math.max(0, Math.min(100, dados.score)) / 100) * volta : 0;

  return (
    <div className={`dg-velocidade${dados ? ` is-${dados.level}` : ""}`}>
      <div className="dg-anel">
        <svg viewBox="0 0 120 120" aria-hidden>
          <circle cx="60" cy="60" r={raio} className="dg-anel-fundo" />
          {dados && (
            <circle
              cx="60"
              cy="60"
              r={raio}
              className="dg-anel-valor"
              strokeDasharray={`${preenchido} ${volta}`}
              transform="rotate(-90 60 60)"
            />
          )}
        </svg>
        <span className="dg-anel-nota">
          {dados ? dados.score : "–"}
          <span className="sr-only"> de 100</span>
        </span>
      </div>
      <div className="dg-velocidade-texto">
        <p className="dg-velocidade-titulo">
          <Icone size={18} aria-hidden /> {titulo}
        </p>
        {dados ? (
          <>
            <p className="dg-veredito">{dados.verdict}</p>
            <p>{dados.text}</p>
          </>
        ) : (
          <p>Não conseguimos medir agora. O teste do Google não respondeu para esta versão do site.</p>
        )}
      </div>
    </div>
  );
}

function BotaoCopiar({ link }: { link: string }) {
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Navegadores antigos ou sem permissão: copia por um campo temporário
      const campo = document.createElement("textarea");
      campo.value = link;
      campo.setAttribute("readonly", "");
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    setCopiado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <>
      <button type="button" className="pw-btn dg-btn-contorno" onClick={copiar}>
        <Link2 size={20} aria-hidden /> {copiado ? "Link copiado!" : "Copiar link do relatório"}
      </button>
      <span className="sr-only" role="status">
        {copiado ? "Link do relatório copiado" : ""}
      </span>
    </>
  );
}
