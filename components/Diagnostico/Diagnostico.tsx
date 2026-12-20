'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Check, LoaderCircle, RotateCcw } from "lucide-react";
import {
  buscarDiagnostico,
  criarDiagnostico,
  ErroDiagnostico,
  type Relatorio as RelatorioDados,
} from "@/lib/diagnostico";
import { asset, whatsappLink } from "@/lib/contact";
import Relatorio from "./Relatorio";
import "./Diagnostico.css";

/**
 * Diagnóstico grátis: formulário -> análise (~1 min, acompanhada aqui) ->
 * relatório. O endereço ganha ?id=... assim que a análise começa, então dá
 * para recarregar a página ou mandar o link do relatório para alguém.
 */

type Fase =
  | { tipo: "formulario" }
  | { tipo: "analisando"; id: string }
  | { tipo: "pronto"; relatorio: RelatorioDados }
  | { tipo: "falhou"; mensagem: string };

type Campo = "site" | "nome" | "whatsapp" | "consentimento";
const CAMPOS: Campo[] = ["site", "nome", "whatsapp", "consentimento"];

const O_QUE_ANALISAMOS = [
  "Velocidade no celular e no computador",
  "Cadeado de segurança (HTTPS)",
  "Como o seu site aparece no Google",
  "Botão de WhatsApp e medição de visitas",
];

// O tempo de cada etapa é estimado: o servidor só avisa quando termina
const ETAPAS = [
  { ate: 5, texto: "Abrindo o seu site" },
  { ate: 12, texto: "Conferindo o cadeado de segurança" },
  { ate: 22, texto: "Vendo como o Google enxerga o site" },
  { ate: 35, texto: "Medindo a velocidade no computador" },
  { ate: 50, texto: "Medindo a velocidade no celular" },
  { ate: Infinity, texto: "Montando o seu relatório" },
];

// O mesmo texto fica registrado no servidor junto com o contato
const TEXTO_ACEITE = "Autorizo a Pura Web a falar comigo pelo WhatsApp sobre este diagnóstico.";

const SEM_SITE_URL = whatsappLink("Olá! Ainda não tenho site e quero saber como a Pura Web pode me ajudar.");

export default function Diagnostico() {
  const [fase, setFase] = useState<Fase>({ tipo: "formulario" });
  const [host, setHost] = useState("");
  const inicio = useRef(0);
  const idAnalise = fase.tipo === "analisando" ? fase.id : null;

  // Link com ?id=: abre o relatório (ou continua acompanhando a análise)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id");
    if (id) {
      inicio.current = Date.now();
      setFase({ tipo: "analisando", id });
    }
  }, []);

  useEffect(() => {
    if (!idAnalise) return;
    let ativo = true;
    let falhas = 0;
    let timer: ReturnType<typeof setTimeout>;

    const consultar = async () => {
      try {
        const relatorio = await buscarDiagnostico(idAnalise);
        if (!ativo) return;
        falhas = 0;
        if (!relatorio) {
          setFase({ tipo: "falhou", mensagem: "Não encontramos esse diagnóstico. Que tal fazer um novo?" });
          return;
        }
        if (relatorio.site?.host) setHost(relatorio.site.host.replace(/^www\./, ""));
        if (relatorio.status === "pronto") {
          setFase({ tipo: "pronto", relatorio });
          return;
        }
        if (relatorio.status === "erro") {
          setFase({
            tipo: "falhou",
            mensagem: relatorio.mensagem || "Não conseguimos concluir a análise. Tente de novo em alguns minutos.",
          });
          return;
        }
      } catch {
        if (!ativo) return;
        falhas += 1;
        if (falhas >= 6) {
          setFase({ tipo: "falhou", mensagem: "Perdemos a conexão com o servidor. Confira sua internet e recarregue a página." });
          return;
        }
      }
      if (Date.now() - inicio.current > 4 * 60_000) {
        setFase({ tipo: "falhou", mensagem: "A análise está demorando mais que o normal. Tente de novo em alguns minutos." });
        return;
      }
      timer = setTimeout(consultar, 2500);
    };

    consultar();
    return () => {
      ativo = false;
      clearTimeout(timer);
    };
  }, [idAnalise]);

  useEffect(() => {
    if (fase.tipo === "pronto") window.scrollTo({ top: 0 });
  }, [fase.tipo]);

  const comecar = (id: string, hostDigitado: string) => {
    window.history.replaceState(null, "", `?id=${encodeURIComponent(id)}`);
    inicio.current = Date.now();
    setHost(hostDigitado);
    setFase({ tipo: "analisando", id });
  };

  const recomecar = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setHost("");
    setFase({ tipo: "formulario" });
    window.scrollTo({ top: 0 });
  };

  if (fase.tipo === "pronto") return <Relatorio relatorio={fase.relatorio} onNovo={recomecar} />;

  return (
    <section className="dg-topo" aria-labelledby="dg-titulo">
      <div className="dg-topo-inner dg-topo-form">
        <div className="dg-copy">
          <h1 id="dg-titulo" className="dg-titulo">
            <span className="dg-titulo-main">
              Seu site está <span className="dg-destaque">ajudando</span> a vender?
            </span>
          </h1>
          <p className="dg-lead">
            Em cerca de 1 minuto, a gente analisa o seu site do jeito que os clientes e o Google veem. Você recebe um
            relatório simples, sem termos técnicos, com o que está bom e o que dá para melhorar.
          </p>
        </div>

        <div className="dg-painel">
          {fase.tipo === "formulario" && <Formulario onEnviado={comecar} />}
          {fase.tipo === "analisando" && <Progresso host={host} inicio={inicio.current} />}
          {fase.tipo === "falhou" && <Falha mensagem={fase.mensagem} onNovo={recomecar} />}
        </div>

        <ul className="dg-lista" aria-label="O que o diagnóstico analisa">
          {O_QUE_ANALISAMOS.map((item) => (
            <li key={item}>
              <Check aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- formulário -- */

function mascararTelefone(valor: string) {
  let d = valor.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function hostDe(site: string) {
  const texto = site.trim();
  try {
    return new URL(/^https?:\/\//i.test(texto) ? texto : `https://${texto}`).hostname.replace(/^www\./, "");
  } catch {
    return texto;
  }
}

function validar(valores: { site: string; nome: string; whatsapp: string }, aceite: boolean) {
  const erros: Partial<Record<Campo, string>> = {};
  const site = valores.site.trim();
  if (!site) erros.site = "Informe o endereço do seu site.";
  else if (!/\.[a-z]{2,}/i.test(site)) erros.site = "Esse endereço não parece um site. Exemplo: www.suaempresa.com.br";
  if (valores.nome.trim().length < 2) erros.nome = "Informe o seu nome.";
  const digitos = valores.whatsapp.replace(/\D/g, "").length;
  if (digitos < 10 || digitos > 11) erros.whatsapp = "Informe o WhatsApp com DDD. Exemplo: (41) 99999-9999";
  if (!aceite) erros.consentimento = "Marque a autorização para podermos falar com você sobre o diagnóstico.";
  return erros;
}

/** De onde o visitante veio (anúncio, campanha): vai junto com o contato */
function lerOrigem() {
  const params = new URLSearchParams(window.location.search);
  const origem: Record<string, string> = {};
  for (const chave of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const valor = params.get(chave);
    if (valor) origem[chave] = valor.slice(0, 150);
  }
  return origem;
}

function Formulario({ onEnviado }: { onEnviado: (id: string, host: string) => void }) {
  const [valores, setValores] = useState({ site: "", nome: "", whatsapp: "" });
  const [aceite, setAceite] = useState(false);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [naoEhSite, setNaoEhSite] = useState(false);
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);
  const abertoEm = useRef(0);
  const origem = useRef<Record<string, string>>({});
  const armadilha = useRef<HTMLInputElement>(null);
  const refs = {
    site: useRef<HTMLInputElement>(null),
    nome: useRef<HTMLInputElement>(null),
    whatsapp: useRef<HTMLInputElement>(null),
    consentimento: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    abertoEm.current = Date.now();
    origem.current = lerOrigem();
  }, []);

  const alterar = (campo: "site" | "nome" | "whatsapp") => (e: ChangeEvent<HTMLInputElement>) => {
    const valor = campo === "whatsapp" ? mascararTelefone(e.target.value) : e.target.value;
    setValores((atual) => ({ ...atual, [campo]: valor }));
    if (erros[campo]) setErros((atual) => ({ ...atual, [campo]: undefined }));
    if (campo === "site") setNaoEhSite(false);
  };

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;
    const novos = validar(valores, aceite);
    setErros(novos);
    setErroGeral("");
    const primeiro = CAMPOS.find((campo) => novos[campo]);
    if (primeiro) {
      refs[primeiro].current?.focus();
      return;
    }

    setEnviando(true);
    try {
      const id = await criarDiagnostico({
        site: valores.site.trim(),
        nome: valores.nome.trim(),
        whatsapp: valores.whatsapp,
        consentimento: aceite,
        nao_preencher: armadilha.current?.value || "",
        t: Date.now() - abertoEm.current,
        origem: origem.current,
      });
      window.gtag?.("event", "generate_lead", { lead_source: "diagnostico" });
      onEnviado(id, hostDe(valores.site));
    } catch (err) {
      const erro = err instanceof ErroDiagnostico ? err : new ErroDiagnostico("Não foi possível começar o diagnóstico. Tente de novo.");
      const campo = CAMPOS.find((c) => c === erro.campo);
      if (campo) {
        setErros({ [campo]: erro.message });
        setNaoEhSite(erro.codigo === "nao-e-site");
        refs[campo].current?.focus();
      } else {
        setErroGeral(erro.message);
      }
      setEnviando(false);
    }
  };

  const propsCampo = (campo: Campo) => ({
    "aria-invalid": erros[campo] ? true : undefined,
    "aria-describedby": erros[campo] ? `dg-erro-${campo}` : undefined,
  });

  return (
    <div className="dg-card">
      <h2 className="dg-card-titulo">Analise o seu site agora</h2>
      <p className="dg-card-sub">Grátis e sem compromisso.</p>

      <form className="dg-form" onSubmit={enviar} noValidate>
        <div className="dg-campo">
          <label htmlFor="dg-site">Endereço do site</label>
          <input
            ref={refs.site}
            id="dg-site"
            name="site"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="www.suaempresa.com.br"
            value={valores.site}
            onChange={alterar("site")}
            {...propsCampo("site")}
          />
          {erros.site && (
            <p id="dg-erro-site" className="dg-erro">
              {erros.site}
              {naoEhSite && (
                <>
                  {" "}
                  <a href={SEM_SITE_URL} target="_blank" rel="noopener noreferrer" data-wa-local="diagnostico-sem-site">
                    Ainda não tem site? Fale com a gente.
                  </a>
                </>
              )}
            </p>
          )}
        </div>

        <div className="dg-campo">
          <label htmlFor="dg-nome">Seu nome</label>
          <input
            ref={refs.nome}
            id="dg-nome"
            name="nome"
            type="text"
            autoComplete="name"
            placeholder="Como podemos te chamar?"
            value={valores.nome}
            onChange={alterar("nome")}
            {...propsCampo("nome")}
          />
          {erros.nome && <p id="dg-erro-nome" className="dg-erro">{erros.nome}</p>}
        </div>

        <div className="dg-campo">
          <label htmlFor="dg-whatsapp">Seu WhatsApp</label>
          <input
            ref={refs.whatsapp}
            id="dg-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(41) 99999-9999"
            value={valores.whatsapp}
            onChange={alterar("whatsapp")}
            {...propsCampo("whatsapp")}
          />
          {erros.whatsapp && <p id="dg-erro-whatsapp" className="dg-erro">{erros.whatsapp}</p>}
        </div>

        {/* Armadilha para robôs: invisível para as pessoas */}
        <div className="dg-armadilha" aria-hidden="true">
          <label>
            Não preencha este campo
            <input ref={armadilha} type="text" name="nao_preencher" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div>
          <label className="dg-aceite">
            <input
              ref={refs.consentimento}
              type="checkbox"
              checked={aceite}
              onChange={(e) => {
                setAceite(e.target.checked);
                if (erros.consentimento) setErros((atual) => ({ ...atual, consentimento: undefined }));
              }}
              {...propsCampo("consentimento")}
            />
            <span>{TEXTO_ACEITE}</span>
          </label>
          {erros.consentimento && <p id="dg-erro-consentimento" className="dg-erro">{erros.consentimento}</p>}
        </div>

        {erroGeral && (
          <p className="dg-erro dg-erro-geral" role="alert">
            {erroGeral}
          </p>
        )}

        <button type="submit" className="pw-btn pw-btn-primary dg-enviar" disabled={enviando}>
          {enviando ? (
            <>
              <LoaderCircle className="dg-gira" size={20} aria-hidden /> Enviando…
            </>
          ) : (
            "Analisar meu site grátis"
          )}
        </button>

        <p className="dg-privacidade">
          Usamos seus dados só para falar com você sobre o diagnóstico. Não compartilhamos com ninguém, e você pode
          pedir para apagar quando quiser pelo contato@puraweb.com.br. Leia a{" "}
          <a href={asset("/privacidade/")}>Política de Privacidade</a>.
        </p>
      </form>

      <p className="dg-sem-site">
        Ainda não tem site? <a href={asset("/")}>A gente cria para você</a>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------- andamento -- */

function Progresso({ host, inicio }: { host: string; inicio: number }) {
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);

  // Link aberto direto: ainda não sabemos de que site é
  if (!host) {
    return (
      <div className="dg-card dg-card-centro" role="status">
        <LoaderCircle className="dg-gira" aria-hidden />
        <p>Carregando o diagnóstico…</p>
      </div>
    );
  }

  const decorrido = (agora - inicio) / 1000;
  const atual = ETAPAS.findIndex((etapa) => decorrido < etapa.ate);
  const porcentagem = Math.min(95, Math.round((decorrido / 60) * 100));

  return (
    <div className="dg-card">
      <p className="dg-card-kicker">Analisando</p>
      <h2 className="dg-card-titulo dg-card-host">{host}</h2>
      <ol className="dg-etapas">
        {ETAPAS.map((etapa, i) => (
          <li key={etapa.texto} className={i < atual ? "is-feita" : i === atual ? "is-atual" : undefined}>
            <span className="dg-etapa-icone" aria-hidden>
              {i < atual ? <Check /> : i === atual ? <LoaderCircle className="dg-gira" /> : null}
            </span>
            {etapa.texto}
          </li>
        ))}
      </ol>
      <div className="dg-barra" aria-hidden>
        <span style={{ width: `${porcentagem}%` }} />
      </div>
      <p className="dg-nota">Leva cerca de 1 minuto. Pode deixar esta página aberta: o relatório aparece aqui.</p>
      <p className="sr-only" role="status">
        {ETAPAS[atual]?.texto}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------- falha -- */

function Falha({ mensagem, onNovo }: { mensagem: string; onNovo: () => void }) {
  return (
    <div className="dg-card" role="alert">
      <p className="dg-card-kicker dg-kicker-alerta">Não deu certo</p>
      <h2 className="dg-card-titulo">Vamos tentar de novo?</h2>
      <p className="dg-texto">{mensagem}</p>
      <div className="dg-falha-acoes">
        <button type="button" className="pw-btn pw-btn-primary dg-enviar" onClick={onNovo}>
          <RotateCcw size={18} aria-hidden /> Fazer novo diagnóstico
        </button>
        <a
          href={whatsappLink("Olá! Tentei fazer o diagnóstico do meu site e não consegui.")}
          target="_blank"
          rel="noopener noreferrer"
          className="dg-link"
          data-wa-local="diagnostico-falha"
        >
          <FaWhatsapp aria-hidden /> Falar com a gente no WhatsApp
        </a>
      </div>
    </div>
  );
}
