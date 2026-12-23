"use client";

import { useId, useState } from "react";
import BotaoWa from "@/components/BotaoWa";
import { whatsappLink } from "@/lib/contact";
import "./FormularioConversa.css";

const OPCOES = {
  site: { rotulo: "Um site", frase: "Preciso de um site." },
  landing: { rotulo: "Uma landing page", frase: "Preciso de uma landing page." },
  loja: { rotulo: "Uma loja online", frase: "Preciso de uma loja online." },
  naoSei: { rotulo: "Ainda não sei", frase: "Ainda não sei qual tipo de site preciso." },
};

type Opcao = keyof typeof OPCOES;

type Props = {
  /** Começo da mensagem: diz de qual página veio o contato */
  saudacao?: string;
  /** Opção que já vem marcada */
  inicial?: Opcao;
  /** Nome do lugar no rastreio do clique (link_location no GA4) */
  local?: string;
  className?: string;
};

/**
 * Formulário que monta a primeira mensagem do WhatsApp: a pessoa escolhe o que
 * precisa, diz o que a empresa faz e a mensagem abre pronta na conversa. Nada é
 * guardado nem enviado pelo site.
 */
export default function FormularioConversa({
  saudacao = "Olá! Vim pelo site da Pura Web.",
  inicial = "site",
  local = "formulario",
  className = "",
}: Props) {
  const id = useId();
  const [opcao, setOpcao] = useState<Opcao>(inicial);
  const [empresa, setEmpresa] = useState("");
  const faz = empresa.trim().replace(/[.\s]+$/, "");
  const mensagem = `${saudacao} ${OPCOES[opcao].frase}${faz ? ` Minha empresa: ${faz}.` : ""}`;

  return (
    <div className={`fc ${className}`.trim()} data-wa-local={local}>
      <fieldset>
        <legend>Eu preciso de</legend>
        <div className="fc-opcoes">
          {(Object.keys(OPCOES) as Opcao[]).map((chave) => (
            <label key={chave}>
              <input
                type="radio"
                name={`${id}-preciso`}
                checked={chave === opcao}
                onChange={() => setOpcao(chave)}
              />
              <span>{OPCOES[chave].rotulo}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="fc-campo">
        <span>O que a sua empresa faz?</span>
        <input
          type="text"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          maxLength={120}
          autoComplete="off"
          aria-describedby={`${id}-dica`}
        />
        <small id={`${id}-dica`}>Exemplo: clínica veterinária em Curitiba</small>
      </label>

      <BotaoWa href={whatsappLink(mensagem)} className="fc-botao">
        Orçamento pelo WhatsApp
      </BotaoWa>
      <p className="fc-nota">A mensagem abre no seu WhatsApp, e você confere antes de enviar.</p>
    </div>
  );
}
