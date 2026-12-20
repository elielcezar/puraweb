/**
 * Artigos do blog (/blog/ e /blog/<slug>/). Cada artigo é um objeto desta lista:
 * para publicar um novo, acrescente um item e faça o build. Nada de banco de
 * dados nem de WordPress: o site é exportado como HTML estático.
 *
 * Formato do `corpo` (renderizado por components/Paginas/Texto.tsx):
 *  - { tipo: "p", texto }              parágrafo
 *  - { tipo: "h2", texto }             subtítulo
 *  - { tipo: "ul" | "ol", itens }      lista
 *  Dentro de qualquer texto: **negrito** e [texto do link](/caminho/ ou https://...).
 *
 * Antes de escrever um artigo novo, a skill content-strategy manda anotar a
 * frase "o que este texto traz que os 10 primeiros resultados não têm". Se não
 * houver, não escreva (ver a análise de SEO, seção 9).
 */

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "ul" | "ol"; itens: string[] };

export interface Post {
  /** Vira o endereço: /blog/<slug>/ */
  slug: string;
  titulo: string;
  /** Descrição que aparece no Google (até ~160 caracteres) */
  descricao: string;
  /** Texto curto da lista do blog */
  resumo: string;
  categoria: string;
  tempoLeitura: string;
  /** AAAA-MM-DD */
  publicadoEm: string;
  /** AAAA-MM-DD; mude quando revisar o conteúdo de verdade */
  atualizadoEm: string;
  corpo: Bloco[];
}

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "2026-12-20" -> "20 de dezembro de 2026" (sem depender de Intl no servidor de build) */
export const dataPorExtenso = (iso: string) => {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${ano}`;
};

export const posts: Post[] = [
  {
    slug: "site-institucional-o-que-e-e-o-que-nao-pode-faltar",
    titulo: "Site institucional: o que é e o que não pode faltar",
    descricao:
      "Entenda o que é um site institucional, para que ele serve e veja a lista do que não pode faltar no site da sua empresa.",
    resumo:
      "O que é um site institucional, para que ele serve e a lista do que não pode faltar no site da sua empresa.",
    categoria: "Sites",
    tempoLeitura: "4 min de leitura",
    publicadoEm: "2026-12-20",
    atualizadoEm: "2026-12-20",
    corpo: [
      {
        tipo: "p",
        texto:
          "**Site institucional é o site que apresenta a sua empresa: quem você é, o que faz, onde está e como falar com você.** É o endereço oficial do seu negócio na internet, aquele que a pessoa encontra quando pesquisa o nome da sua empresa no Google.",
      },
      { tipo: "h2", texto: "Para que serve um site institucional" },
      {
        tipo: "p",
        texto:
          "Antes de fechar negócio, muita gente pesquisa a empresa. O site é o que ela encontra, e a primeira impressão conta. Um site institucional serve para:",
      },
      {
        tipo: "ul",
        itens: [
          "**Passar confiança.** Um site bem feito mostra que a empresa existe, está ativa e cuida dos detalhes.",
          "**Ser encontrado.** Quem pesquisa o nome da sua empresa, ou o serviço que você faz, chega até você.",
          "**Reunir as informações num lugar só.** Serviços, endereço, horários e contatos, em vez de espalhados pelo Instagram e por mensagens.",
          "**Levar ao contato.** Com o botão de WhatsApp à vista, quem gostou fala com você na hora.",
        ],
      },
      { tipo: "h2", texto: "O que não pode faltar" },
      {
        tipo: "ol",
        itens: [
          "**Quem você é e o que faz, logo na primeira tela.** Quem chega precisa entender em poucos segundos se está no lugar certo.",
          "**Seus serviços ou produtos**, cada um com uma explicação curta e clara.",
          "**Um jeito fácil de falar com você:** botão de WhatsApp, telefone, e-mail ou formulário, sempre à vista.",
          "**Endereço e área de atendimento**, se a sua empresa atende num local físico ou numa região.",
          "**Provas de que você entrega:** projetos feitos, clientes que autorizaram o uso do nome e avaliações reais.",
          "**Perguntas frequentes**, com respostas curtas sobre preço, prazo e como funciona.",
          "**Boa leitura no celular.** Muita gente vai abrir o seu site pelo telefone.",
          "**Rapidez.** Um site que demora a abrir faz a pessoa desistir antes de ler. Você pode [fazer o diagnóstico do seu site](/diagnostico/) e ver como ele se sai.",
          "**Política de privacidade**, se o site tem formulário ou coleta dados de quem visita.",
        ],
      },
      { tipo: "h2", texto: "Quantas páginas um site institucional precisa?" },
      {
        tipo: "p",
        texto:
          "Para a maioria das pequenas empresas, de uma a cinco páginas bastam. O conjunto mais comum é **Início, Sobre, Serviços e Contato**; quem tem equipe costuma acrescentar uma página para ela. Se o seu objetivo é simples, uma página única bem feita também funciona.",
      },
      { tipo: "h2", texto: "Site institucional ou landing page?" },
      {
        tipo: "p",
        texto:
          "O site institucional apresenta a empresa inteira. A [landing page](/landing-page/) é uma página única, feita para levar o visitante a uma ação só, como pedir um orçamento depois de clicar num anúncio. Muitas empresas começam por um e acrescentam o outro depois.",
      },
      { tipo: "h2", texto: "Quanto custa um site institucional?" },
      {
        tipo: "p",
        texto:
          "Depende do tamanho e das funcionalidades. Na Pura Web, os valores estão publicados na página de [preços](/precos/), e você recebe uma simulação grátis do seu site antes de decidir. Veja também como funciona a [criação de sites](/criacao-de-sites/).",
      },
    ],
  },
];

export const postPorSlug = (slug: string) => posts.find((post) => post.slug === slug);
