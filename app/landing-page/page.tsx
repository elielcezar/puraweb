import type { Metadata } from "next";
import { BarChart3, Gauge, Megaphone, MessageCircle, Smartphone, Target } from "lucide-react";
import { asset } from "@/lib/contact";
import { breadcrumbLd, paginaMetadata, servicoLd } from "@/lib/seo";
import {
  BotaoLink,
  BotaoWhatsapp,
  Cabeca,
  Cartoes,
  ChamadaFinal,
  Faq,
  LinksRelacionados,
  PaginaInterna,
  Passos,
  Secao,
  Titulo,
  Topo,
} from "@/components/Paginas/blocos";
import { GradeProjetos, projetosPorId } from "@/components/Paginas/Projetos";

/**
 * Página de criação de landing page (/landing-page/), destino do grupo
 * "Landing page" do Google Ads. Primeira versão. O preço "a partir de R$ 490"
 * é o do contexto de produto e do plano Essencial (components/Planos.tsx).
 */

const CAMINHO = "/landing-page/";
const TITULO = "Criação de Landing Page a partir de R$ 490 | Pura Web";
const DESCRICAO =
  "Landing page rápida, com a sua marca e feita para uma ação só: chamar no WhatsApp ou pedir orçamento. A partir de R$ 490, em até 12x sem juros.";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Vim pela página de landing page da Pura Web e quero uma simulação da minha página.";

const ENTREGA = [
  {
    icon: Target,
    titulo: "Uma oferta, uma ação",
    texto: "Título claro, o que você oferece e um botão bem à vista. Sem menu com várias páginas para tirar a atenção.",
  },
  {
    icon: MessageCircle,
    titulo: "WhatsApp ou formulário",
    texto: "O visitante chama você direto no WhatsApp ou deixa o contato, do jeito que for melhor para o seu negócio.",
  },
  {
    icon: Smartphone,
    titulo: "Pronta para o celular",
    texto: "Pensada primeiro para a tela onde a pessoa vai abrir o link: o celular.",
  },
  {
    icon: Gauge,
    titulo: "Carrega rápido",
    texto: "Página leve, para o visitante não desistir antes de ver a sua oferta.",
  },
  {
    icon: Megaphone,
    titulo: "Pronta para receber anúncios",
    texto: "Feita para ser o destino do clique de um anúncio no Google ou no Instagram.",
  },
  {
    icon: BarChart3,
    titulo: "Google Analytics instalado",
    texto: "Você acompanha quantas pessoas visitam a página.",
  },
];

const PASSOS = [
  {
    titulo: "Você chama no WhatsApp",
    texto: "Conta o que você quer vender ou captar, e para quem.",
  },
  {
    titulo: "A gente faz uma simulação grátis",
    texto: "Você vê a página com a sua marca e as suas cores antes de fechar. Sem compromisso.",
  },
  {
    titulo: "Aprovou? A gente monta tudo",
    texto: "Design, textos, imagens e configurações. Você só envia o logo e as informações da oferta.",
  },
  {
    titulo: "Landing page no ar",
    texto: "O prazo vem combinado no orçamento, antes de você fechar.",
  },
];

const PERGUNTAS = [
  {
    pergunta: "O que é uma landing page?",
    resposta: (
      <p>
        É uma página única, feita para uma ação só: pedir um orçamento, chamar no WhatsApp, deixar o contato ou comprar.
        Como não tem menu com várias páginas, o visitante não se distrai e vai até o botão.
      </p>
    ),
  },
  {
    pergunta: "Quanto custa uma landing page?",
    resposta: (
      <p>
        A partir de R$ 490, em pagamento único e em até 12x sem juros no cartão. O valor final depende do que a página
        precisa ter, e você recebe o orçamento junto com a simulação grátis. Veja os planos na página de{" "}
        <a href={asset("/precos/")}>preços</a>.
      </p>
    ),
  },
  {
    pergunta: "Landing page ou site: qual eu preciso?",
    resposta: (
      <p>
        Se você quer que o visitante faça uma coisa só, como pedir um orçamento depois de clicar num anúncio, a landing
        page é o caminho. Se você quer apresentar a empresa inteira e ser encontrado no Google pelo seu nome, o melhor é um{" "}
        <a href={asset("/criacao-de-sites/")}>site</a>. Muitas empresas têm os dois.
      </p>
    ),
  },
  {
    pergunta: "Posso usar a landing page nos anúncios do Google e do Instagram?",
    resposta: (
      <p>
        Pode. A página é feita justamente para receber o clique de um anúncio e levar a pessoa até o WhatsApp ou ao
        formulário.
      </p>
    ),
  },
  {
    pergunta: "Quanto tempo leva?",
    resposta: <p>O prazo vem combinado no orçamento, antes de você fechar. Você vê a simulação antes de decidir.</p>,
  },
  {
    pergunta: "Tem mensalidade?",
    resposta: (
      <p>
        Pela criação da página, não: o pagamento é único. Hospedagem e domínio ficam por sua conta, e a gente configura
        os dois.
      </p>
    ),
  },
  {
    pergunta: "Vocês atendem fora de Curitiba?",
    resposta: (
      <p>
        Sim. O atendimento é pelo WhatsApp, para todo o Brasil. Em Curitiba, também dá para conversar pessoalmente.
      </p>
    ),
  },
];

const jsonLd = [
  servicoLd({
    caminho: CAMINHO,
    nome: "Criação de landing page",
    descricao: DESCRICAO,
    precoMinimo: 490,
  }),
  breadcrumbLd([{ nome: "Landing page", caminho: CAMINHO }]),
];

export default function LandingPagePage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Quer mais contatos?"
        titulo={
          <>
            A gente cria a sua <span className="lv-destaque">landing page</span>
          </>
        }
        abertura="Uma página única, com a sua marca, pensada para o visitante fazer uma coisa só: chamar você no WhatsApp, pedir um orçamento ou deixar o contato."
      >
        <p className="lv-preco-topo">
          Landing pages a partir de <strong>R$ 490,00</strong>
        </p>
        <div className="pg-acoes">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero a simulação da minha página</BotaoWhatsapp>
          <BotaoLink href="/precos/">Ver preços e planos</BotaoLink>
        </div>
      </Topo>

      <Secao id="o-que-e" fundo="claro">
        <div className="lv-para-quem">
          <Titulo subtitulo="O que é">Uma página para uma ação só</Titulo>
          <div className="lv-para-quem-texto">
            <p>
              Landing page é uma página única, feita para uma ação só: pedir um orçamento, chamar no WhatsApp, deixar o
              contato ou comprar. É a página para onde você leva o clique de um anúncio no Google ou no Instagram.
            </p>
            <p className="lv-nota">
              A diferença para um site: o site apresenta a empresa inteira, em várias páginas. A landing page tem um
              objetivo só, e tudo nela leva até ele.
            </p>
          </div>
        </div>
      </Secao>

      <Secao id="landing-ou-site" fundo="branco">
        <Cabeca subtitulo="Landing page ou site?">Qual é o seu caso</Cabeca>
        <div className="pg-tabela-janela">
          <table className="pg-tabela">
            <caption className="sr-only">Diferenças entre landing page e site institucional</caption>
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Landing page</th>
                <th scope="col">Site institucional</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Objetivo</th>
                <td>Levar o visitante a uma ação só</td>
                <td>Apresentar a empresa e passar confiança</td>
              </tr>
              <tr>
                <th scope="row">Páginas</th>
                <td>Uma</td>
                <td>Várias: início, sobre, serviços, contato</td>
              </tr>
              <tr>
                <th scope="row">Bom para</th>
                <td>Campanhas, lançamentos, um serviço específico</td>
                <td>Ser encontrado pelo nome da empresa e mostrar tudo o que você faz</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Secao>

      <Secao id="entrega" fundo="escuro">
        <Cabeca subtitulo="O que vem na sua página">Feita para converter</Cabeca>
        <Cartoes itens={ENTREGA} />
      </Secao>

      <Secao id="como-funciona" fundo="petroleo">
        <Cabeca subtitulo="Como funciona?">Do WhatsApp à página no ar</Cabeca>
        <Passos itens={PASSOS} />
        <div className="lv-centro">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero a simulação da minha página</BotaoWhatsapp>
        </div>
      </Secao>

      <Secao id="projetos" fundo="branco">
        <Cabeca subtitulo="Landing pages que criamos">Projetos que falam por nós</Cabeca>
        <GradeProjetos itens={projetosPorId(["fora", "task"])} />
        <p className="lv-apoio">
          Veja outros trabalhos no <a href={asset("/portfolio/")} className="lv-loja-link">portfólio</a>.
        </p>
      </Secao>

      <Secao id="preco" fundo="verde">
        <div className="lv-preco">
          <Titulo subtitulo="Quanto custa?">Landing pages a partir de R$ 490,00</Titulo>
          <p className="lv-preco-destaque">Pagamento único pela criação, em até 12x sem juros no cartão.</p>
          <p className="lv-preco-texto">
            O valor final depende do que a página precisa ter. Você recebe o orçamento junto com a simulação grátis, antes
            de decidir.
          </p>
          <div className="pg-preco-acoes">
            <BotaoWhatsapp mensagem={MENSAGEM} className="lv-btn-escuro">
              Quero a simulação da minha página
            </BotaoWhatsapp>
            <BotaoLink href="/precos/">Ver todos os planos</BotaoLink>
          </div>
        </div>
      </Secao>

      <Faq itens={PERGUNTAS} />

      <Secao id="outros-servicos" fundo="claro">
        <LinksRelacionados
          titulo="Veja também"
          itens={[
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Preços", href: "/precos/" },
            { texto: "Diagnóstico grátis do seu site", href: "/diagnostico/" },
            { texto: "Portfólio", href: "/portfolio/" },
          ]}
        />
      </Secao>

      <ChamadaFinal
        subtitulo="Bora começar?"
        titulo="Vamos ver como a sua página pode ficar?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero a simulação da minha página"
      />
    </PaginaInterna>
  );
}
