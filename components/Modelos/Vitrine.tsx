"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import BotaoWa from "@/components/BotaoWa";
import { asset, whatsappLink } from "@/lib/contact";
import { CATEGORIAS, MODELOS, type CategoriaId, type Modelo } from "@/lib/modelos";
import "./Vitrine.css";

/**
 * Vitrine de modelos: filtro por segmento, grade de cards altos que mostram o
 * topo do print da página inteira e, ao passar o mouse, rolam até o fim (como
 * na vitrine do The7). Clicar abre a página inteira numa janela, com o botão
 * para pedir o modelo pelo WhatsApp. No celular não há mouse: o card mostra o
 * topo e o toque abre a janela.
 */

const POR_PAGINA = 12;

/** Altura da "tela" do card dividida pela largura (300 x 515, como na referência) */
const PROPORCAO_TELA = 515 / 300;

/** Print mais baixo que isso não tem o que rolar: preenche o card cortando as laterais */
const PROPORCAO_CURTA = 1.8;


/** Nome curto da categoria, para a linha de baixo do card caber em uma linha só */
const ROTULO_CURTO: Record<CategoriaId, string> = {
  empresas: "Empresas",
  lojas: "Lojas virtuais",
  restaurantes: "Restaurantes",
  saude: "Saúde",
  educacao: "Educação",
  imoveis: "Imóveis",
  eventos: "Eventos e lazer",
  agencias: "Agências",
  tecnologia: "Tecnologia",
  causas: "Causas",
};

type Filtro = CategoriaId | "todos";

/** "Todos": uma categoria de cada vez, em rodízio, para os primeiros cards já mostrarem variedade */
function emRodizio(): Modelo[] {
  const filas = CATEGORIAS.map((c) => MODELOS.filter((m) => m.categoria === c.id));
  const saida: Modelo[] = [];
  for (let i = 0; saida.length < MODELOS.length; i++) {
    for (const fila of filas) if (fila[i]) saida.push(fila[i]);
  }
  return saida;
}

const TODOS = emRodizio();

/** Quanto tempo a rolagem do card leva: proporcional ao tamanho do print, entre 3 e 14 s */
function duracaoDaRolagem(m: Modelo) {
  const proporcao = m.altura / m.largura;
  return Math.min(14, Math.max(3, 2 * (proporcao - PROPORCAO_TELA)));
}

function Card({ modelo, onAbrir }: { modelo: Modelo; onAbrir: (m: Modelo) => void }) {
  const curto = modelo.altura / modelo.largura < PROPORCAO_CURTA;

  return (
    <li className="mv-card">
      <div className="mv-tela">
        <img
          src={asset(`/modelos/${modelo.arquivo}`)}
          alt=""
          width={modelo.largura}
          height={modelo.altura}
          loading="lazy"
          decoding="async"
          className={curto ? "mv-img mv-curto" : "mv-img"}
          style={{ ["--mv-dur" as string]: `${duracaoDaRolagem(modelo).toFixed(1)}s` }}
        />
        <button
          type="button"
          className="mv-abrir"
          onClick={() => onAbrir(modelo)}
          aria-label={`Ver a página inteira do modelo ${modelo.id}: ${modelo.titulo}`}
        >
          <span className="mv-chip" aria-hidden="true">
            <Maximize2 size={16} /> Ver página inteira
          </span>
        </button>
      </div>
      <div className="mv-info">
        <h3 className="mv-nome">{modelo.titulo}</h3>
        <p className="mv-meta">
          Modelo {modelo.id} · {ROTULO_CURTO[modelo.categoria]}
        </p>
      </div>
    </li>
  );
}

function Janela({ modelo, onFechar }: { modelo: Modelo; onFechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (!dialogo.open) dialogo.showModal();
    // a janela modal não trava a rolagem da página que está por trás
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, []);

  const mensagem = `Olá! Vim pelo site da Pura Web e quero o modelo ${modelo.id} (${modelo.titulo}).`;

  return (
    <dialog
      ref={ref}
      className="mv-janela"
      aria-label={`Modelo ${modelo.id}: ${modelo.titulo}`}
      onClose={onFechar}
      // clique no fundo escuro (fora da caixa) fecha
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="mv-janela-caixa">
        <div className="mv-janela-rolagem" tabIndex={0}>
          <img
            src={asset(`/modelos/${modelo.arquivo}`)}
            alt={`Página inteira do modelo ${modelo.id}: ${modelo.titulo}`}
            width={modelo.largura}
            height={modelo.altura}
            decoding="async"
          />
        </div>
        <button type="button" className="mv-janela-fechar" onClick={() => ref.current?.close()} aria-label="Fechar">
          <X size={24} strokeWidth={3} aria-hidden="true" />
        </button>
        <BotaoWa
          href={whatsappLink(mensagem)}
          data-wa-local="vitrine-modelo"
          className="lv-btn mv-janela-cta"
        >
          Quero este modelo
        </BotaoWa>
      </div>
    </dialog>
  );
}

export default function Vitrine() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [visiveis, setVisiveis] = useState(POR_PAGINA);
  const [aberto, setAberto] = useState<Modelo | null>(null);

  const filtros = useMemo(
    () => [
      { id: "todos" as Filtro, nome: "Todos", total: MODELOS.length },
      ...CATEGORIAS.map((c) => ({ id: c.id as Filtro, nome: c.nome, total: MODELOS.filter((m) => m.categoria === c.id).length })),
    ],
    [],
  );

  const lista = useMemo(() => (filtro === "todos" ? TODOS : MODELOS.filter((m) => m.categoria === filtro)), [filtro]);
  const mostrados = lista.slice(0, visiveis);

  function escolher(id: Filtro) {
    setFiltro(id);
    setVisiveis(POR_PAGINA);
  }

  return (
    <div className="mv">
      <h2 className="sr-only">Modelos de site</h2>

      <div className="mv-filtros" role="group" aria-label="Filtrar por segmento">
        {filtros.map((f) => {
          const ativo = f.id === filtro;
          return (
            <button
              key={f.id}
              type="button"
              className={ativo ? "mv-filtro mv-filtro-ativo" : "mv-filtro"}
              aria-pressed={ativo}
              onClick={() => escolher(f.id)}
            >
              {f.nome} <span className="mv-filtro-n">{f.total}</span>
            </button>
          );
        })}
      </div>

      <p className="mv-dica">
        <span className="mv-dica-mouse">Passe o mouse sobre um modelo para ver a página inteira. Clique para abrir.</span>
        <span className="mv-dica-toque">Toque em um modelo para ver a página inteira.</span>
      </p>

      <ul className="mv-grade">
        {mostrados.map((m) => (
          <Card key={m.id} modelo={m} onAbrir={setAberto} />
        ))}
      </ul>

      <p className="mv-contagem" aria-live="polite">
        Mostrando {mostrados.length} de {lista.length} modelos
      </p>

      {mostrados.length < lista.length && (
        <div className="mv-mais-bloco">
          <button type="button" className="mv-mais" onClick={() => setVisiveis((v) => v + POR_PAGINA)}>
            Ver mais modelos
          </button>
        </div>
      )}

      {aberto && <Janela key={aberto.id} modelo={aberto} onFechar={() => setAberto(null)} />}
    </div>
  );
}
