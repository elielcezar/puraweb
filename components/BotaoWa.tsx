import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  children: ReactNode;
  /** Tamanho do ícone do WhatsApp e da seta (os dois iguais, para o texto ficar centrado) */
  tamanho?: number;
};

/**
 * Botão de WhatsApp: ícone do WhatsApp numa ponta, seta na outra e o texto no
 * meio. O pulso no hover e o alinhamento vêm de `.pw-wa` (app/globals.css);
 * cores, fundo e tamanho continuam nas classes de cada botão (`className`).
 */
export default function BotaoWa({ children, className = "", tamanho = 22, ...rest }: Props) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest} className={`pw-wa ${className}`.trim()}>
      <FaWhatsapp size={tamanho} aria-hidden className="pw-wa-icone" />
      <span className="pw-wa-texto">{children}</span>
      <ArrowRight size={tamanho} aria-hidden className="pw-wa-seta" />
    </a>
  );
}
