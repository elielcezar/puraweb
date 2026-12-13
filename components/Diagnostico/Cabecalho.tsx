import { Send } from "lucide-react";
import { WHATSAPP_URL, asset } from "@/lib/contact";

/**
 * Cabeçalho da página do diagnóstico: a mesma pílula do cabeçalho da home,
 * sem o menu (as seções da home não existem aqui). O logo volta para a home.
 */
export default function Cabecalho() {
  return (
    <header className="fixed left-0 right-0 top-3 z-[100] mx-auto flex w-[97%] max-w-[1400px] items-center justify-between rounded-full bg-[#141a26]/80 py-3 pl-5 pr-3 backdrop-blur-sm landscape:w-[90%]">
      <a href={asset("/")} aria-label="Pura Web, página inicial">
        <img
          src={asset("/logo-pura.webp")}
          alt="Pura Web"
          width="121"
          height="57"
          className="mt-[-16px] h-[47px] w-[100px] md:h-[57px] md:w-[121px]"
        />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-local="diagnostico-cabecalho"
        className="flex items-center gap-2 rounded-full bg-neongreen px-4 py-2 text-[15px] font-bold text-[#0b0f19] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neongreen"
      >
        Orçamento Rápido <Send className="h-5 w-5 portrait:hidden" aria-hidden />
      </a>
    </header>
  );
}
