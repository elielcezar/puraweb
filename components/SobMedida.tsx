import { ArrowRight, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/contact";
import "./SobMedida.css";

/**
 * Bloco de preços sob medida, depois das duas tabelas de planos: como o
 * orçamento funciona (texto e lista à esquerda) e, à direita, um painel com as
 * etapas e a divisão do pagamento. Primeira versão: o texto, a divisão do
 * pagamento e o valor do exemplo ficam nas constantes abaixo, para serem
 * ajustados sem mexer na marcação.
 */

const MENSAGEM = "Olá! Vim pelo site da Pura Web e gostaria de um orçamento sob medida.";

const LISTA = [
  {
    titulo: "Conversa pelo WhatsApp",
    texto: "Você conta o que a sua empresa faz e o que o site precisa fazer. Sem compromisso.",
  },
  {
    titulo: "Proposta detalhada",
    texto: "Escopo, prazo e valor por escrito, com uma simulação de como o site ficaria com a sua marca.",
  },
  {
    titulo: "Metade agora, metade na entrega",
    texto: "O segundo pagamento só acontece quando você aprova o site pronto.",
  },
];

const ETAPAS = [
  { titulo: "Conversa no WhatsApp", detalhe: "sem compromisso" },
  { titulo: "Proposta e simulação", detalhe: "com a sua marca" },
  { titulo: "Aprovação", detalhe: "e início do projeto" },
];

const EXEMPLO = { total: "R$ 4.000", metade: "R$ 2.000" };

export default function SobMedida() {
  return (
    <section id="sob-medida" className="pw-sm" aria-labelledby="pw-sm-titulo">
      <div className="pw-sm-inner">
        <div className="pw-sm-copy">
          <p className="pw-sm-kicker">
            <span className="pw-sm-kicker-icone">
              <Sparkles size={16} aria-hidden />
            </span>
            Projeto sob medida
          </p>

          <h2 id="pw-sm-titulo" className="pw-sm-titulo">
            <span className="pw-sm-script">Conte o que você precisa.</span>
            <span className="pw-sm-titulo-main">Receba uma proposta fechada</span>
          </h2>

          <p className="pw-sm-lead">
            Precisa de funções que não estão nos pacotes? Fale com a gente pelo WhatsApp e conte o que o seu negócio
            precisa. O orçamento é gratuito e o valor é combinado antes de começar.
          </p>

          <ul className="pw-sm-lista">
            {LISTA.map(({ titulo, texto }) => (
              <li key={titulo}>
                <strong>{titulo}</strong>
                <span>{texto}</span>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink(MENSAGEM)}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-local="sob-medida"
            className="pw-sm-botao"
          >
            Solicitar orçamento
            <ArrowRight size={20} aria-hidden />
          </a>
        </div>

        <div className="pw-sm-painel">
          <ol className="pw-sm-passos">
            {ETAPAS.map(({ titulo, detalhe }) => (
              <li key={titulo} className="pw-sm-passo">
                <strong>{titulo}</strong>
                <span>{detalhe}</span>
              </li>
            ))}
          </ol>

          <div className="pw-sm-pagamentos">
            <div className="pw-sm-pag pw-sm-pag-inicio">
              <p className="pw-sm-pag-rotulo">50% no início</p>
              <p className="pw-sm-pag-valor">{EXEMPLO.metade}</p>
              <p className="pw-sm-pag-detalhe">pago ao aprovar a proposta</p>
            </div>
            <div className="pw-sm-pag pw-sm-pag-entrega">
              <p className="pw-sm-pag-rotulo">50% na entrega</p>
              <p className="pw-sm-pag-valor">{EXEMPLO.metade}</p>
              <p className="pw-sm-pag-detalhe">depois que você aprova o site pronto</p>
            </div>
          </div>

          <p className="pw-sm-nota">Exemplo para um projeto de {EXEMPLO.total}.</p>
        </div>
      </div>
    </section>
  );
}
