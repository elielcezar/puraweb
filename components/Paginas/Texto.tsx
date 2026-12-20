import { asset } from "@/lib/contact";
import type { Bloco } from "@/lib/blog";

/**
 * Texto com **negrito** e [link](/caminho/ ou https://...), usado nos artigos
 * do blog (lib/blog.ts). Links do próprio site respeitam o basePath do build;
 * links de fora abrem em outra aba.
 */
export function TextoInline({ texto }: { texto: string }) {
  const partes = texto.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);

  return (
    <>
      {partes.map((parte, i) => {
        const negrito = parte.match(/^\*\*([^*]+)\*\*$/);
        if (negrito) return <strong key={i}>{negrito[1]}</strong>;

        const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, rotulo, destino] = link;
          return destino.startsWith("/") ? (
            <a key={i} href={asset(destino)}>
              {rotulo}
            </a>
          ) : (
            <a key={i} href={destino} target="_blank" rel="noopener noreferrer">
              {rotulo}
            </a>
          );
        }

        return parte;
      })}
    </>
  );
}

/** Corpo de um artigo: parágrafos, subtítulos (h2) e listas */
export function CorpoArtigo({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((bloco, i) => {
        switch (bloco.tipo) {
          case "h2":
            return <h2 key={i}>{bloco.texto}</h2>;
          case "p":
            return (
              <p key={i}>
                <TextoInline texto={bloco.texto} />
              </p>
            );
          case "ul":
          case "ol": {
            const Lista = bloco.tipo;
            return (
              <Lista key={i}>
                {bloco.itens.map((item) => (
                  <li key={item}>
                    <TextoInline texto={item} />
                  </li>
                ))}
              </Lista>
            );
          }
        }
      })}
    </>
  );
}
