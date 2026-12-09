'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Registra cada clique em link do WhatsApp como o evento `whatsapp_click` no
 * GA4, com o parâmetro `link_location` dizendo de onde veio o clique:
 * o `data-wa-local` mais próximo, senão o id da seção, senão header/footer.
 *
 * Para virar conversão: no GA4, marque `whatsapp_click` como evento principal
 * (Admin > Eventos) e importe-o no Google Ads. Se o Pixel da Meta for
 * instalado, o mesmo clique também vai como o evento padrão `Contact`.
 *
 * Um ouvinte só no documento cobre todos os links, inclusive os que forem
 * criados depois.
 */
export default function WhatsappTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Botão do meio também abre o link (em outra aba)
      if (e.type === 'auxclick' && e.button !== 1) return;

      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
      if (!link) return;

      const area = link.closest<HTMLElement>('[data-wa-local], section[id], header, footer');
      const location = area?.dataset.waLocal || area?.id || area?.tagName.toLowerCase() || 'pagina';

      window.gtag?.('event', 'whatsapp_click', { link_location: location });
      window.fbq?.('track', 'Contact');
    };

    document.addEventListener('click', onClick);
    document.addEventListener('auxclick', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('auxclick', onClick);
    };
  }, []);

  return null;
}
