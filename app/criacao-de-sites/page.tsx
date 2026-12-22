import type { Metadata } from "next";
import { Globe, LayoutTemplate, Search, Share2, Smartphone, Wrench } from "lucide-react";
import { asset, whatsappLink } from "@/lib/contact";
import { breadcrumbLd, paginaMetadata, servicoLd } from "@/lib/seo";
import {
  BotaoLink,
  BotaoWhatsapp,
  Cabeca,
  Cartoes,
  ChamadaFinal,
  Faq,
  PaginaInterna,
  Passos,
  Secao,
  Titulo,
} from "@/components/Paginas/blocos";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Prevention from "@/components/Prevention";
import Portfolio from "@/components/Portfolio/Portfolio";
import { PlanosSiteNovo } from "@/components/Planos";
import SobMedida from "@/components/SobMedida";

/**
 * Página de criação de sites (/criacao-de-sites/), destino do grupo "Criação
 * de sites" do Google Ads. Primeira versão: os textos vêm do FAQ da home e do
 * contexto de produto (Marketing Digital/.agents/product-marketing.md). O
 * preço "a partir de R$ 490" é o mesmo do plano Essencial (components/Planos.tsx).
 */

const CAMINHO = "/criacao-de-sites/";
const TITULO = "Criação de Sites Profissionais em Curitiba | Pura Web";
const DESCRICAO =
  "Criação de sites profissionais, rápidos e prontos para o celular. Agência em Curitiba, a partir de R$ 490 em até 12x sem juros. Peça a simulação grátis.";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const MENSAGEM = "Olá! Vim pela página de criação de sites da Pura Web e quero uma simulação do meu site.";

const ENTREGA = [
  {
    icon: LayoutTemplate,
    titulo: "Design com a sua marca",
    texto:
      "Layout com o seu logo, as suas cores e o jeito da sua empresa. Partimos de modelos prontos e testados ou criamos do zero, se você preferir.",
  },
  {
    icon: Smartphone,
    titulo: "Pronto para o celular",
    texto: "O site abre bem no celular, no tablet e no computador. É no celular que muita gente vai ver o seu site.",
  },
  {
    icon: Share2,
    titulo: "WhatsApp e redes sociais",
    texto:
      "Botão de WhatsApp e ligação com o Instagram, o Facebook e as outras redes que você usa, mais um formulário de contato.",
  },
  {
    icon: Globe,
    titulo: "Domínio e hospedagem configurados",
    texto: "A gente configura o endereço e a hospedagem para o site entrar no ar. Esses dois custos ficam por sua conta.",
  },
  {
    icon: Search,
    titulo: "Preparado para o Google",
    texto: "Títulos, descrições e estrutura pensados para o seu site ser encontrado nas buscas.",
  },
  {
    icon: Wrench,
    titulo: "Você consegue mexer depois",
    texto: "Treinamento básico para gerenciar o site e, depois da entrega, suporte grátis para ajustes e dúvidas.",
  },
];

const PASSOS = [
  {
    titulo: "Você chama no WhatsApp",
    texto: "Conta o que a sua empresa faz e o que você espera do site.",
  },
  {
    titulo: "A gente faz uma simulação grátis",
    texto: "Você vê como o site pode ficar, já com a sua marca e as suas cores. Sem compromisso.",
  },
  {
    titulo: "Aprovou? A gente monta tudo",
    texto: "Design, textos, imagens e configurações. Você só envia o logo e as informações da empresa.",
  },
  {
    titulo: "Site no ar",
    texto: "Sites simples ficam prontos em 3 a 5 dias. Projetos mais elaborados podem levar até 1 mês.",
  },
];

const PERGUNTAS = [
  {
    pergunta: "Quanto custa um site?",
    resposta: (
      <p>
        A partir de R$ 490, em pagamento único e em até 12x sem juros no cartão. O valor final depende do tamanho do
        projeto e das funcionalidades que você precisa, e você recebe o orçamento junto com a simulação grátis. Veja os
        planos na página de <a href={asset("/precos/")}>preços</a>.
      </p>
    ),
  },
  {
    pergunta: "Quanto tempo leva para ficar pronto?",
    resposta: (
      <p>
        Sites institucionais simples geralmente ficam prontos em 3 a 5 dias. Projetos mais elaborados podem levar até 1
        mês. O prazo vem combinado no orçamento.
      </p>
    ),
  },
  {
    pergunta: "Tem mensalidade?",
    resposta: (
      <p>
        Pela criação do site, não: o pagamento é único. Hospedagem e domínio ficam por sua conta, e a gente configura os
        dois. Se quiser que a gente cuide das atualizações depois, existe um plano de manutenção mensal, que é opcional.
      </p>
    ),
  },
  {
    pergunta: "O que está incluído?",
    resposta: (
      <p>
        Design personalizado, site pronto para o celular, otimização para o Google, integração com o WhatsApp,
        configuração de domínio e hospedagem, formulário de contato e treinamento básico para gerenciar o site.
      </p>
    ),
  },
  {
    pergunta: "Posso alterar o site depois?",
    resposta: (
      <p>
        Pode. Depois da entrega você pode pedir ajustes e atualizações, contratar o plano de manutenção mensal ou pagar
        só as alterações de que precisar, quando precisar.
      </p>
    ),
  },
  {
    pergunta: "Qual a diferença entre site e landing page?",
    resposta: (
      <p>
        O site apresenta a empresa em várias páginas. A landing page é uma página única, feita para uma ação só, como
        pedir um orçamento. Veja a explicação completa em <a href={asset("/landing-page/")}>criação de landing page</a>.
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
    nome: "Criação de sites profissionais",
    descricao: DESCRICAO,
    precoMinimo: 490,
  }),
  breadcrumbLd([{ nome: "Criação de sites", caminho: CAMINHO }]),
];

export default function CriacaoDeSitesPage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Hero
        script="Precisa de um site?"
        titulo={
          <>
            A gente cria o seu <span className="pw-hero-accent">site profissional</span>
          </>
        }
        texto={
          <>
            Site rápido, com a sua marca e pronto para o celular. A gente faz tudo: design, textos, imagens, domínio e
            botão de WhatsApp. Você vê a simulação antes de pagar. <strong>Sites a partir de R$ 490,00.</strong>
          </>
        }
        whatsappHref={whatsappLink(MENSAGEM)}
      />

      <Credibility />

      <Secao id="para-quem" fundo="claro">
        <div className="lv-para-quem">
          <Titulo subtitulo="Para quem é">Seu negócio, com um endereço na internet</Titulo>
          <div className="lv-para-quem-texto">
            <p>
              Antes de fechar negócio, o cliente pesquisa o nome da sua empresa no Google. O site é o que ele encontra: é
              ele que mostra quem você é, o que faz e como chamar.
            </p>
            <p>
              A Pura Web cria sites para pequenas e médias empresas e profissionais liberais: salões, clínicas,
              escritórios, restaurantes, oficinas, imobiliárias, academias e lojas.
            </p>
            <p className="lv-nota">
              Nos construtores de site do tipo faça você mesmo, quem monta e mantém o site é você. Aqui a gente monta
              tudo, e você paga a criação uma vez só.
            </p>
          </div>
        </div>
      </Secao>

      <Secao id="entrega" fundo="escuro">
        <Cabeca subtitulo="O que vem no seu site">Pronto para receber clientes</Cabeca>
        <Cartoes itens={ENTREGA} />
      </Secao>

      <Secao id="como-funciona" fundo="petroleo">
        <Cabeca subtitulo="Como funciona?">Do WhatsApp ao site no ar</Cabeca>
        <Passos itens={PASSOS} />
        <div className="lv-centro">
          <BotaoWhatsapp mensagem={MENSAGEM}>Quero a simulação do meu site</BotaoWhatsapp>
        </div>
      </Secao>

      <Prevention />
      <Portfolio />

      <Secao id="preco" fundo="claro">
        <div className="lv-preco">
          <Titulo subtitulo="Planos e Preços">Quanto Custa?</Titulo>
          <p className="lv-preco-destaque">Pagamento único pela criação, em até 12x sem juros no cartão.</p>
          <p className="lv-preco-texto">
            O valor final depende do tamanho do projeto. Mais páginas e funcionalidades especiais entram no orçamento,
            que você recebe junto com a simulação grátis.
          </p>
        </div>
        <PlanosSiteNovo />
        <div className="lv-centro">
          <BotaoLink href="/precos/">Ver todos os planos</BotaoLink>
        </div>
      </Secao>

      <SobMedida />

      <Faq itens={PERGUNTAS} />

      <ChamadaFinal
        subtitulo="Bora começar?"
        titulo="Vamos ver como o seu site pode ficar?"
        texto="Chama a gente no WhatsApp e receba uma simulação grátis, com a sua marca e as suas cores. Sem compromisso."
        mensagem={MENSAGEM}
        botao="Quero a simulação do meu site"
      />
    </PaginaInterna>
  );
}
