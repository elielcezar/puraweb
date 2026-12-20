import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { asset, whatsappLink } from "@/lib/contact";
import { jsonLdTexto } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// As páginas internas usam as classes lv-* da página de loja online (mesmo
// visual: Noite, Verde Pura, Oswald, Just Another Hand). Só o que é novo
// fica em Paginas.css (classes pg-*).
import "@/components/LojaVirtual/LojaVirtual.css";
import "./Paginas.css";

/**
 * Blocos das páginas internas: /criacao-de-sites/, /landing-page/, /precos/,
 * /portfolio/, /sobre/, /blog/ e /privacidade/. Todos são componentes de
 * servidor: viram HTML puro no build.
 *
 * Os cliques no WhatsApp viram `whatsapp_click` no GA4 (WhatsappTracking), com
 * o id da seção em `link_location`: por isso toda seção tem id.
 */

/** Página interna: cabeçalho da home, conteúdo, rodapé e dados estruturados */
export function PaginaInterna({ children, jsonLd }: { children: ReactNode; jsonLd?: unknown[] }) {
  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdTexto({ "@context": "https://schema.org", "@graph": jsonLd }),
          }}
        />
      )}
      <div className="lv">
        <Header />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}

/** Subtítulo manuscrito encostado no título, como pede o manual da marca */
export function Titulo({
  id,
  subtitulo,
  children,
  as: Tag = "h2",
  menor = false,
}: {
  id?: string;
  subtitulo: string;
  children: ReactNode;
  as?: "h1" | "h2";
  /** Para títulos longos (artigos do blog) */
  menor?: boolean;
}) {
  return (
    <Tag id={id} className={menor ? "lv-titulo pg-titulo-menor" : "lv-titulo"}>
      <span className="lv-subtitulo">{subtitulo}</span>
      <span className="lv-titulo-main">{children}</span>
    </Tag>
  );
}

/** Botão verde do WhatsApp; a mensagem pronta diz de qual página veio o contato */
export function BotaoWhatsapp({
  mensagem,
  children,
  className = "",
}: {
  mensagem: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`lv-btn lv-btn-primary ${className}`}
    >
      <FaWhatsapp size={22} aria-hidden />
      {children}
    </a>
  );
}

/** Botão de contorno, para o segundo caminho (ver preços, ver projetos) */
export function BotaoLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={asset(href)} className="lv-btn lv-btn-outline">
      {children}
    </a>
  );
}

/** Topo escuro da página: título (h1), abertura e os botões (children) */
export function Topo({
  subtitulo,
  titulo,
  abertura,
  children,
  antes,
  menor = false,
}: {
  subtitulo: string;
  titulo: ReactNode;
  abertura?: ReactNode;
  children?: ReactNode;
  /** Acima do título (migalhas) */
  antes?: ReactNode;
  menor?: boolean;
}) {
  return (
    <section id="topo" className="lv-topo pg-topo">
      <div className="pg-topo-inner">
        {antes}
        <Titulo as="h1" subtitulo={subtitulo} menor={menor}>
          {titulo}
        </Titulo>
        {abertura && <p className="lv-abertura">{abertura}</p>}
        {children}
      </div>
    </section>
  );
}

type Fundo = "claro" | "branco" | "escuro" | "petroleo" | "verde";

/** Seção com fundo da marca e conteúdo centralizado */
export function Secao({
  id,
  fundo = "claro",
  estreita = false,
  children,
}: {
  id: string;
  fundo?: Fundo;
  /** Coluna de leitura (textos longos) */
  estreita?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`lv-secao lv-${fundo}`}
      // O Verde Pura leva o padrão de "P" bem suave (ver LojaVirtual.css)
      style={fundo === "verde" ? { ["--lv-padrao" as string]: `url(${asset("/padrao-p.webp")})` } : undefined}
    >
      <div className={estreita ? "lv-container pg-estreita" : "lv-container"}>{children}</div>
    </section>
  );
}

/** Título centralizado de uma seção */
export function Cabeca({ subtitulo, children }: { subtitulo: string; children: ReactNode }) {
  return (
    <div className="lv-cabeca">
      <Titulo subtitulo={subtitulo}>{children}</Titulo>
    </div>
  );
}

/** Cartões com ícone (para seções escuras) */
export function Cartoes({ itens }: { itens: { icon: LucideIcon; titulo: string; texto: string }[] }) {
  return (
    <ul className="lv-cartoes">
      {itens.map(({ icon: Icone, titulo, texto }) => (
        <li key={titulo} className="lv-cartao">
          <span className="lv-cartao-icone" aria-hidden="true">
            <Icone size={26} strokeWidth={2} />
          </span>
          <h3 className="lv-cartao-titulo">{titulo}</h3>
          <p>{texto}</p>
        </li>
      ))}
    </ul>
  );
}

/** Passos numerados (para seções escuras) */
export function Passos({ itens }: { itens: { titulo: string; texto: string }[] }) {
  return (
    <ol className={itens.length === 3 ? "lv-passos pg-passos-3" : "lv-passos"}>
      {itens.map((passo, i) => (
        <li key={passo.titulo} className="lv-passo">
          <span className="lv-passo-numero" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="lv-passo-titulo">{passo.titulo}</h3>
          <p>{passo.texto}</p>
        </li>
      ))}
    </ol>
  );
}

/** Perguntas e respostas em <details>: todas as respostas ficam no HTML */
export function Faq({
  itens,
  subtitulo = "Ficou com dúvida?",
  titulo = "Perguntas frequentes",
  intro = "Não achou a sua pergunta? Chama no WhatsApp que a gente responde.",
}: {
  itens: { pergunta: string; resposta: ReactNode }[];
  subtitulo?: string;
  titulo?: string;
  intro?: string;
}) {
  return (
    <section id="faq" className="lv-secao lv-claro">
      <div className="lv-container lv-faq">
        <div>
          <Titulo subtitulo={subtitulo}>{titulo}</Titulo>
          <p className="lv-faq-intro">{intro}</p>
        </div>
        <div className="lv-faq-lista">
          {itens.map((item, i) => (
            <details key={item.pergunta} className="lv-faq-item" open={i === 0}>
              <summary>{item.pergunta}</summary>
              <div className="pg-faq-resposta">{item.resposta}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Chamada final, escura, com o botão do WhatsApp */
export function ChamadaFinal({
  subtitulo,
  titulo,
  texto,
  mensagem,
  botao,
}: {
  subtitulo: string;
  titulo: string;
  texto: string;
  mensagem: string;
  botao: string;
}) {
  return (
    <section id="contato-final" className="lv-secao lv-escuro lv-final">
      <div className="lv-container lv-centro">
        <Titulo subtitulo={subtitulo}>{titulo}</Titulo>
        <p className="lv-final-texto">{texto}</p>
        <BotaoWhatsapp mensagem={mensagem}>{botao}</BotaoWhatsapp>
        <p className="lv-final-contato">
          <a href="tel:+5541995077950">(41) 99507-7950</a> · Atendimento presencial em Curitiba
        </p>
      </div>
    </section>
  );
}

/** Caminho até a página, para quem entrou por uma busca (e para o Google) */
export function Migalhas({ itens }: { itens: { nome: string; caminho?: string }[] }) {
  return (
    <nav aria-label="Você está em" className="pg-migalhas">
      <ol>
        <li>
          <a href={asset("/")}>Início</a>
        </li>
        {itens.map((item, i) => (
          <li key={item.nome}>
            {item.caminho && i < itens.length - 1 ? (
              <a href={asset(item.caminho)}>{item.nome}</a>
            ) : (
              <span aria-current="page">{item.nome}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Links para outras páginas do site, em pílulas (ligação interna entre as páginas) */
export function LinksRelacionados({ titulo, itens }: { titulo: string; itens: { texto: string; href: string }[] }) {
  return (
    <nav aria-label={titulo} className="pg-relacionados">
      <p>{titulo}</p>
      <ul>
        {itens.map((item) => (
          <li key={item.href}>
            <a href={asset(item.href)}>{item.texto}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
