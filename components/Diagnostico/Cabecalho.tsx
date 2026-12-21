import { WHATSAPP_URL, asset } from "@/lib/contact";
import BotaoWa from "@/components/BotaoWa";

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
      <BotaoWa
        href={WHATSAPP_URL}
        tamanho={18}
        data-wa-local="diagnostico-cabecalho"
        className="pw-wa-compacto max-md:[&_.pw-wa-seta]:hidden max-[340px]:gap-1.5 max-[340px]:px-3 max-[340px]:text-sm whitespace-nowrap flex items-center gap-2 rounded-full bg-neongreen px-4 py-2 text-[15px] font-bold text-white transition-colors hover:bg-deepgray focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neongreen"
      >
        Orçamento Rápido
      </BotaoWa>
    </header>
  );
}
