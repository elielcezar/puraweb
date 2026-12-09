'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

import './PortfolioModal.css';

/**
 * Modal de um projeto: galeria à esquerda, texto à direita (empilha em tela
 * retrato). É montado só enquanto está aberto (ver Portfolio.tsx), então o
 * carrossel começa limpo a cada abertura.
 */
interface PortfolioModalProps {
  onClose: () => void;
  title: string;
  description: string;
  images: string[];
  link: string;
}

/** Com `link`, a imagem abre o site em nova aba; sem link, fica como está */
function ImageLink({ link, title, children }: { link: string; title: string; children: ReactNode }) {
  if (!link) return <>{children}</>;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Acesse ${title}`} className="pf-modal-image-link">
      {children}
    </a>
  );
}

export default function PortfolioModal({ onClose, title, description, images, link }: PortfolioModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 1,
    align: 'center',
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  // Esc fecha, a página atrás não rola e o foco vai para o modal e volta ao
  // card que o abriu
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="pf-modal-overlay">
      <div className="pf-modal-backdrop" onClick={onClose} aria-hidden />

      <div className="pf-modal-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <button ref={closeRef} type="button" onClick={onClose} className="pf-modal-close" aria-label="Fechar">
          <X size={24} />
        </button>

        <div className="pf-modal-body">
          <div className="pf-modal-gallery">
            {images.length === 1 ? (
              <div className="pf-modal-gallery-single">
                <ImageLink link={link} title={title}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- galeria com object-fit, sem dimensões nos dados */}
                  <img src={images[0]} alt={title} decoding="async" />
                </ImageLink>
              </div>
            ) : (
              <div className="pf-modal-carousel">
                <div className="pf-modal-viewport" ref={emblaRef}>
                  <div className="pf-modal-container">
                    {images.map((src, i) => (
                      <div key={src} className="pf-modal-slide">
                        <ImageLink link={link} title={title}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- galeria com object-fit, sem dimensões nos dados */}
                          <img
                            src={src}
                            alt={`${title} - imagem ${i + 1}`}
                            loading={i === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        </ImageLink>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pf-modal-controls">
                  <button type="button" onClick={scrollPrev} aria-label="Imagem anterior">
                    <ChevronLeft size={22} />
                  </button>
                  <div className="pf-modal-dots">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => scrollTo(i)}
                        className={`pf-modal-dot${i === selectedIndex ? ' active' : ''}`}
                        aria-label={`Imagem ${i + 1}`}
                        aria-current={i === selectedIndex || undefined}
                      />
                    ))}
                  </div>
                  <button type="button" onClick={scrollNext} aria-label="Próxima imagem">
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pf-modal-info">
            <div className="pf-modal-info-inner">
              <h3>{title}</h3>

              {description && (
                <div className="pf-modal-content" dangerouslySetInnerHTML={{ __html: description }} />
              )}

              {link && (
                <div>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="pw-btn pw-btn-primary pf-modal-link">
                    <ExternalLink size={18} aria-hidden />
                    Acesse o site
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
