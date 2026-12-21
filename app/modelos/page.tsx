import type { Metadata } from "next";
import { breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { MODELOS } from "@/lib/modelos";
import { BotaoLink, BotaoWhatsapp, ChamadaFinal, PaginaInterna, Secao, Topo } from "@/components/Paginas/blocos";
import Vitrine from "@/components/Modelos/Vitrine";

/**
 * Vitrine de modelos (/modelos/): os prints de lib/modelos.ts (arquivos em
 * public/modelos/), com filtro por segmento e rolagem da página inteira no hover.
 */

const CAMINHO = "/modelos/";
const TITULO = "Modelos de Site Prontos para o Seu Negócio | Pura Web";
const DESCRICAO =
  "Veja modelos de site para vários tipos de negócio, escolha o que mais combina com a sua empresa e a Pura Web adapta com a sua marca e coloca no ar.";

export const metadata: Metadata = {
  ...paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO }),
  // Fora do Google (e do sitemap) por enquanto, como a página que existia antes.
  // Para liberar, é só apagar esta linha e acrescentar /modelos/ em app/sitemap.ts.
  robots: { index: false, follow: true },
};

const MENSAGEM = "Olá! Vi os modelos de site da Pura Web e quero uma simulação do meu.";

export default function ModelosPage() {
  return (
    <PaginaInterna jsonLd={[breadcrumbLd([{ nome: "Modelos", caminho: CAMINHO }])]}>
      <Topo
        subtitulo="Modelos prontos"
        titulo={
          <>
            Escolha o modelo <span className="lv-destaque">do seu site</span>
          </>
        }
        abertura={`${MODELOS.length} modelos para vários tipos de negócio. Passe o mouse para ver a página inteira, escolha o que mais combina com a sua empresa e a gente cuida do resto: marca, cores, textos e imagens.`}
      >
        <div className="pg-acoes">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero uma simulação grátis</BotaoWhatsapp>
          <BotaoLink href="/precos/">Ver preços e planos</BotaoLink>
        </div>
      </Topo>

      <Secao id="vitrine" fundo="claro">
        <Vitrine />
      </Secao>

      <ChamadaFinal
        subtitulo="Não achou o seu?"
        titulo="A gente cria do zero"
        texto="Se nenhum modelo combinar com o seu negócio, a gente cria o seu site do zero. Chama no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero uma simulação grátis"
      />
    </PaginaInterna>
  );
}
