import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { descricaoTexto, portfolioItems, type PortfolioItem } from "@/lib/portfolio";

/** Os projetos de `lib/portfolio.ts` com os ids pedidos, na ordem pedida */
export const projetosPorId = (ids: string[]): PortfolioItem[] =>
  ids.map((id) => portfolioItems.find((item) => item.id === id)).filter((item): item is PortfolioItem => !!item);

/** Cartão de projeto: miniatura, categoria, nome, o que foi feito e o link do site no ar */
function CartaoProjeto({ item }: { item: PortfolioItem }) {
  return (
    <article className="lv-loja">
      <Image
        src={item.thumb}
        alt={`Tela do projeto ${item.title}`}
        width={item.thumbWidth}
        height={item.thumbHeight}
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        className="lv-loja-img"
      />
      <div className="lv-loja-texto">
        <p className="lv-loja-categoria">{item.category}</p>
        <h3 className="lv-loja-nome">{item.title}</h3>
        <p>{descricaoTexto(item)}</p>
        {item.link ? (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="lv-loja-link">
            Ver o site no ar <ArrowUpRight size={18} aria-hidden />
          </a>
        ) : (
          <p className="pg-loja-semlink">Projeto sob medida, sem endereço público.</p>
        )}
      </div>
    </article>
  );
}

/** Grade de projetos em duas colunas, dentro de uma seção */
export function GradeProjetos({ itens }: { itens: PortfolioItem[] }) {
  return (
    <div className="lv-lojas">
      {itens.map((item) => (
        <CartaoProjeto key={item.id} item={item} />
      ))}
    </div>
  );
}
