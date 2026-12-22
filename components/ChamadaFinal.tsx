import BotaoWa from "@/components/BotaoWa";
import { whatsappLink } from "@/lib/contact";
// Visual das páginas internas (classes lv-*): o bloco leva o escopo `.lv`
// consigo, então funciona também fora delas (na home, por exemplo).
import "@/components/LojaVirtual/LojaVirtual.css";
import "@/components/Paginas/Paginas.css";

type Props = {
  subtitulo?: string;
  titulo?: string;
  texto?: string;
  /** Texto que já vai escrito na conversa do WhatsApp */
  mensagem?: string;
  botao?: string;
};

/**
 * Chamada final (#contato-final), a última seção antes do rodapé. Sem props,
 * é a da home; as páginas internas passam os próprios textos.
 */
export default function ChamadaFinal({
  subtitulo = "Bora começar?",
  titulo = "Pronto para conquistar mais clientes?",
  texto = "Chama a gente no WhatsApp e conta o que você precisa. O orçamento é grátis e sem compromisso.",
  mensagem = "Olá! Vim pelo site da Pura Web e gostaria de um orçamento.",
  botao = "Orçamento pelo WhatsApp",
}: Props) {
  return (
    <section id="contato-final" className="lv lv-secao lv-escuro lv-final">
      <div className="lv-container lv-centro">
        <h2 className="lv-titulo">
          <span className="lv-subtitulo">{subtitulo}</span>
          <span className="lv-titulo-main">{titulo}</span>
        </h2>
        <p className="lv-final-texto">{texto}</p>
        <BotaoWa href={whatsappLink(mensagem)} className="lv-btn lv-btn-primary">
          {botao}
        </BotaoWa>
        <p className="lv-final-contato">
          <a href="tel:+5541995077950">(41) 99507-7950</a> · Atendimento presencial em Curitiba
        </p>
      </div>
    </section>
  );
}
