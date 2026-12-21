import { Sparkles } from "lucide-react";
import BotaoWa from "@/components/BotaoWa";
import { whatsappLink } from "@/lib/contact";
import "./SobMedida.css";

/**
 * Bloco de preços sob medida, depois das duas tabelas de planos: como o
 * orçamento funciona (texto à esquerda) e, à direita, um painel com as
 * etapas e a divisão do pagamento. Primeira versão: o texto, a divisão do
 * pagamento e o valor do exemplo ficam nas constantes abaixo, para serem
 * ajustados sem mexer na marcação.
 */

const MENSAGEM = "Olá! Vim pelo site da Pura Web e gostaria de um orçamento sob medida.";

const ETAPAS = [
  { titulo: "Conversa no WhatsApp", detalhe: "sem compromisso" },
  { titulo: "Proposta e simulação", detalhe: "com a sua marca" },
  { titulo: "Aprovação", detalhe: "e início do projeto" },
];

const EXEMPLO = { total: "R$ 4.000", metade: "R$ 2.000" };

export default function SobMedida() {
  return (
    <section id="sob-medida" className="pw-sm">
      <div className="pw-sm-inner">
        <div className="pw-sm-copy">
          <p className="pw-sm-kicker">
            <span className="pw-sm-kicker-icone">
              <Sparkles size={32} aria-hidden />
            </span>
            Projetos sob medida
          </p>

          <h2 className="pw-sm-titulo">
            <span className="pw-sm-titulo-main">Receba uma proposta fechada</span>
          </h2>

          <p className="pw-sm-lead">
            Precisa de funções que não estão nos pacotes? Fale com a gente pelo WhatsApp e conte o que o seu negócio
            precisa. O orçamento é gratuito e o valor é combinado antes de começar.
          </p>

          <BotaoWa href={whatsappLink(MENSAGEM)} data-wa-local="sob-medida" className="pw-sm-botao">
            Solicitar orçamento
          </BotaoWa>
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
