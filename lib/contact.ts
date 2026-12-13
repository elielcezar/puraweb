/** Canais de contato usados em todo o site. */

/**
 * A mensagem pré-preenchida identifica de qual site veio a conversa: o
 * elielcezar.com usa o mesmo número com outro texto.
 */
const WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Pura Web e gostaria de um orçamento.';

/** Link do WhatsApp da Pura Web com uma mensagem pronta */
export const whatsappLink = (message: string) =>
  `https://wa.me/5541995077950?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink(WHATSAPP_MESSAGE);

/** Prefixa um caminho de /public com o basePath do build (vazio em produção) */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
