'use client';

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Gauge } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import PortfolioModal from "./PortfolioModal";
import { descricaoTexto, portfolioItems, type PortfolioItem } from "@/lib/portfolio";
import { asset } from "@/lib/contact";
import TracoCurvo from "@/components/TracoCurvo";

import "./Portfolio.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Mesmo valor do @media em Portfolio.css: abaixo disso a seção é uma grade simples */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Carrossel do portfólio, portado do elielcezar.com. No desktop mostra 5
 * projetos com o central ampliado; abaixo de 1024px vira uma grade. Clicar no
 * projeto central (ou em qualquer um na grade) abre o modal com a galeria.
 */
export default function Portfolio() {
  const [current, setCurrent] = useState<PortfolioItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    breakpoints: { "(max-width: 1023px)": { active: false } },
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const closeModal = useCallback(() => setCurrent(null), []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="portfolio" className="pf">
      <div className="pf-head">
        <p className="pf-kicker">Muito além de um site bonito:</p>
        <h2 className="pf-title">uma estrutura pensada para você vender mais</h2>
        <TracoCurvo className="mx-auto" />
      </div>

      {/* No desktop o carrossel ocupa a largura toda da tela */}
      <div className="pf-carousel" ref={emblaRef}>
        <div className="pf-track">
          {portfolioItems.map((item, i) => {
            const isSelected = i === selectedIndex;
            return (
              <div key={item.id} className={`pf-slide${isSelected ? " is-selected" : ""}`}>
                {/* Na grade (mobile) e no item central abre o modal; no
                    carrossel, os itens laterais só vêm para o centro */}
                <button
                  type="button"
                  className="pf-item"
                  onClick={() =>
                    isSelected || !window.matchMedia(DESKTOP_QUERY).matches
                      ? setCurrent(item)
                      : emblaApi?.scrollTo(i)
                  }
                  aria-label={`Ver detalhes de ${item.title}`}
                >
                  {/* Moldura de janela de navegador em volta do print */}
                  <div className="pf-window">
                    <div className="pf-window-bar" aria-hidden>
                      <span /><span /><span />
                    </div>
                    <div className="pf-item-image">
                      <Image
                        src={item.thumb}
                        alt={`Tela do projeto ${item.title}`}
                        width={item.thumbWidth}
                        height={item.thumbHeight}
                        sizes="(max-width: 720px) 100vw, (max-width: 1023px) 50vw, 30vw"
                      />
                    </div>
                  </div>

                  <div className="pf-item-content">
                    <span className="pf-item-title">{item.title}</span>
                    <span className="pf-item-category">{item.category}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pf-controls">
        <button type="button" onClick={scrollPrev} aria-label="Projeto anterior">
          <ChevronLeft size={22} />
        </button>
        <span className="pf-counter" aria-live="polite">
          {pad(selectedIndex + 1)} / {pad(portfolioItems.length)}
        </span>
        <button type="button" onClick={scrollNext} aria-label="Próximo projeto">
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="pf-cta">
        <a href={asset("/diagnostico/")} className="pw-btn pw-btn-primary">
          <Gauge size={22} aria-hidden />
          Faça um diagnóstico do seu site GRÁTIS
        </a>
      </div>

      {/* O texto de cada projeto também fica no HTML da página (o modal só
          monta o texto depois do clique): o Google e as IAs leem a lista
          sem clicar, e a pessoa abre se quiser. */}
      <details className="pf-lista">
        <summary>Ver a descrição de todos os projetos</summary>
        <ul>
          {portfolioItems.map((item) => (
            <li key={item.id}>
              <h3>
                {item.title} <span>{item.category}</span>
              </h3>
              <p>{descricaoTexto(item)}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  Ver o site de {item.title}
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="pf-lista-todos">
          <a href={asset("/portfolio/")}>Ver todos os projetos em uma página</a>
        </p>
      </details>

      {current && (
        <PortfolioModal
          key={current.id}
          onClose={closeModal}
          title={current.title}
          description={current.description}
          images={current.images}
          link={current.link}
        />
      )}
    </section>
  );
}
