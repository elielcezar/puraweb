"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { DEPOIMENTOS } from "@/lib/depoimentos";

/** Cópias de cada lado: o máximo de cartões visíveis (o CSS define quantos cabem em cada largura) */
const COPIAS = 5;
const AUTOPLAY_MS = 1000;
const TRANSICAO_MS = 450;
/** Quanto do cartão é preciso arrastar para trocar */
const LIMIAR_ARRASTE = 0.2;

/**
 * Carrossel infinito dos depoimentos da home, em largura total.
 * Setas, bolinhas, autoplay a cada 1 s e arraste com mouse ou dedo.
 *
 * Infinito: a lista vem com cópias dos últimos cartões antes e dos primeiros
 * depois. Quando o trilho para numa cópia, volta para o cartão real sem
 * animação, e a troca não aparece.
 * O autoplay para com o mouse em cima, com foco no teclado, durante o
 * arraste e para quem pede menos movimento no sistema.
 */
export default function LojaDepoimentos() {
  const total = DEPOIMENTOS.length;
  const itens = [...DEPOIMENTOS.slice(-COPIAS), ...DEPOIMENTOS, ...DEPOIMENTOS.slice(0, COPIAS)];

  const [indice, setIndice] = useState(0);
  const [animar, setAnimar] = useState(true);
  const [pausado, setPausado] = useState(false);
  const [menosMovimento, setMenosMovimento] = useState(false);
  const [arraste, setArraste] = useState(0);
  const [arrastando, setArrastando] = useState(false);

  const janelaRef = useRef<HTMLDivElement>(null);
  const inicioX = useRef(0);
  const inicioY = useRef(0);
  const larguraCartao = useRef(1);

  const foraDoLugar = indice < 0 || indice >= total;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMenosMovimento(mq.matches);
    const mudou = (e: MediaQueryListEvent) => setMenosMovimento(e.matches);
    mq.addEventListener("change", mudou);
    return () => mq.removeEventListener("change", mudou);
  }, []);

  const ir = useCallback(
    (passos: number) => {
      if (foraDoLugar || passos === 0) return;
      setAnimar(true);
      setIndice((i) => Math.max(-COPIAS, Math.min(total, i + passos)));
    },
    [foraDoLugar, total]
  );

  // Autoplay: recomeça a contar a cada troca, inclusive as feitas à mão
  useEffect(() => {
    if (pausado || arrastando || menosMovimento) return;
    const id = setTimeout(() => ir(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [indice, pausado, arrastando, menosMovimento, ir]);

  // Parou numa cópia: depois da animação, salta para o cartão real
  useEffect(() => {
    if (!foraDoLugar) return;
    const id = setTimeout(() => {
      setAnimar(false);
      setIndice((i) => ((i % total) + total) % total);
    }, TRANSICAO_MS);
    return () => clearTimeout(id);
  }, [foraDoLugar, total]);

  // Religa a transição depois do salto invisível
  useEffect(() => {
    if (animar || arrastando) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setAnimar(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [animar, arrastando]);

  // ---------- Arraste (mouse e dedo) ----------

  const aoPressionar = (e: PointerEvent<HTMLDivElement>) => {
    if (foraDoLugar || (e.pointerType === "mouse" && e.button !== 0)) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const janela = janelaRef.current;
    const primeiro = janela?.querySelector<HTMLElement>(".lv-dep-item");
    larguraCartao.current = primeiro?.offsetWidth || 1;
    inicioX.current = e.clientX;
    inicioY.current = e.clientY;
    setArrastando(true);
    setAnimar(false);
    // Segura o ponteiro mesmo se ele sair da janela durante o arraste
    try {
      janela?.setPointerCapture(e.pointerId);
    } catch {}
  };

  const aoMover = (e: PointerEvent<HTMLDivElement>) => {
    if (!arrastando) return;
    setArraste(e.clientX - inicioX.current);
  };

  const aoSoltar = (e: PointerEvent<HTMLDivElement>) => {
    if (!arrastando) return;
    try {
      janelaRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
    const dx = e.clientX - inicioX.current;
    const fracao = dx / larguraCartao.current;
    // Arrastou o bastante: anda o número de cartões arrastados (no mínimo um)
    let passos = 0;
    if (Math.abs(fracao) >= LIMIAR_ARRASTE) {
      passos = -Math.sign(fracao) * Math.max(1, Math.round(Math.abs(fracao)));
    }
    setArrastando(false);
    setArraste(0);
    setAnimar(true);
    if (passos) setIndice((i) => Math.max(-COPIAS, Math.min(total, i + passos)));
  };

  const ativo = ((indice % total) + total) % total;

  return (
    <div
      className="lv-dep"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de clientes"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div
        ref={janelaRef}
        className={`lv-dep-janela${arrastando ? " lv-dep-arrastando" : ""}`}
        onPointerDown={aoPressionar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
      >
        <ul
          className="lv-dep-trilho"
          style={{
            transform: `translateX(calc(${indice + COPIAS} * -100% / var(--lv-dep-n) + ${arraste}px))`,
            transition: animar && !arrastando ? `transform ${TRANSICAO_MS}ms ease` : "none",
          }}
        >
          {itens.map((d, i) => {
            const real = i >= COPIAS && i < COPIAS + total;
            return (
              <li key={i} className="lv-dep-item" aria-hidden={real ? undefined : true}>
                <figure className="lv-depoimento">
                  <Quote size={28} className="lv-depoimento-aspas" aria-hidden />
                  <blockquote>{d.content}</blockquote>
                  <figcaption className="lv-depoimento-autor">
                    <span className="lv-depoimento-estrelas" aria-label={`Nota ${d.rating} de 5`}>
                      {Array.from({ length: d.rating }, (_, s) => (
                        <Star key={s} size={14} fill="currentColor" strokeWidth={0} aria-hidden />
                      ))}
                    </span>
                    <strong>{d.name}</strong>
                    <span>
                      {d.role} · {d.location}
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <button type="button" className="lv-dep-seta lv-dep-seta-ant" onClick={() => ir(-1)} aria-label="Depoimento anterior">
          <ChevronLeft size={24} aria-hidden />
        </button>
        <button type="button" className="lv-dep-seta lv-dep-seta-prox" onClick={() => ir(1)} aria-label="Próximo depoimento">
          <ChevronRight size={24} aria-hidden />
        </button>
      </div>

      <div className="lv-dep-bolinhas">
        {DEPOIMENTOS.map((d, i) => (
          <button
            key={i}
            type="button"
            className="lv-dep-bolinha"
            aria-label={`Depoimento ${i + 1} de ${total}: ${d.name}`}
            aria-current={i === ativo ? "true" : undefined}
            onClick={() => {
              if (foraDoLugar) return;
              setAnimar(true);
              setIndice(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
