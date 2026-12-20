import TracoCurvo from "@/components/TracoCurvo";
import "./QualidadeSite.css";

/**
 * Bloco escuro "Qualidade além da aparência", depois do bloco de preços sob
 * medida: título, texto de apoio e seis cards. Os textos ficam na
 * lista abaixo, para serem ajustados sem mexer na marcação.
 */

const CARDS = [
  {
    titulo: "Celular em primeiro lugar",
    texto:
      "Textos legíveis, navegação clara e botões acessíveis em telas menores. O visitante não deveria precisar ampliar a página para encontrar informações.",
  },
  {
    titulo: "Carregamento e estrutura",
    texto:
      "Imagens adequadas e recursos escolhidos com critério. O desempenho também depende da hospedagem, do conteúdo e das integrações.",
  },
  {
    titulo: "Contatos que fazem sentido",
    texto:
      "Telefone, WhatsApp, formulário ou outros canais conforme a necessidade. O site não precisa impor uma única forma de interação.",
  },
  {
    titulo: "Preparação para buscadores",
    texto:
      "Estrutura de conteúdo e páginas que possam ser compreendidas e indexadas. Posicionamento e tráfego dependem de fatores adicionais.",
  },
  {
    titulo: "Segurança e continuidade",
    texto:
      "HTTPS, atualizações e backups devem ser considerados na operação do site. A cobertura de manutenção é definida conforme a contratação.",
  },
  {
    titulo: "Possibilidade de evolução",
    texto:
      "Novos serviços, páginas e integrações podem ser planejados à medida que o negócio muda, conforme a tecnologia e o plano escolhidos.",
  },
];

export default function QualidadeSite() {
  return (
    <section id="qualidade" className="pw-ql" aria-labelledby="pw-ql-titulo">
      <div className="pw-ql-inner">
        <header className="pw-ql-cab">
          <h2 id="pw-ql-titulo" className="pw-ql-titulo">
            <span className="pw-ql-script">Um site bonito precisa ser também</span>
            <span className="pw-ql-titulo-main">um site que funciona</span>
          </h2>
          <TracoCurvo className="mx-auto mb-6" />
          <p className="pw-ql-lead">
            A experiência de quem visita sua empresa não depende apenas do visual. Um projeto profissional precisa
            considerar leitura, navegação, dispositivos, conteúdo e os meios de interação definidos para o negócio.
          </p>
        </header>

        <ul className="pw-ql-grade">
          {CARDS.map(({ titulo, texto }) => (
            <li key={titulo} className="pw-ql-card">
              <h3 className="pw-ql-card-titulo">{titulo}</h3>
              <p className="pw-ql-card-texto">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
