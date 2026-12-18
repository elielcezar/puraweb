'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Conversão "Whatsapp (1)" do Google Ads (categoria Contacto), criada em
 * 18/12/2026. É a conversão principal da conta; a "Whatsapp" importada do GA4
 * fica como secundária, para o clique não contar duas vezes.
 */
const CONVERSAO_ADS_WHATSAPP = 'AW-1034915400/tYpwCJn7mc8dEMicvu0D';

/**
 * Registra cada clique em link do WhatsApp:
 * - no GA4, como o evento `whatsapp_click`, com o parâmetro `link_location`
 *   dizendo de onde veio o clique: o `data-wa-local` mais próximo, senão o id
 *   da seção, senão header/footer;
 * - no Google Ads, como conversão (CONVERSAO_ADS_WHATSAPP). Os links abrem em
 *   outra aba, então não é preciso esperar o envio antes de sair da página;
 * - no Pixel da Meta, se for instalado, como o evento padrão `Contact`.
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
      window.gtag?.('event', 'conversion', { send_to: CONVERSAO_ADS_WHATSAPP });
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
