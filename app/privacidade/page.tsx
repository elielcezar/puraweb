import type { Metadata } from "next";
import { SITE_URL, breadcrumbLd, paginaMetadata } from "@/lib/seo";
import { PaginaInterna, Secao, Topo } from "@/components/Paginas/blocos";

/**
 * Política de privacidade (/privacidade/). RASCUNHO escrito a partir do que o
 * código faz hoje (formulário do diagnóstico, diagnostico-api, Google
 * Analytics e Google Ads). Antes de publicar, confirmar:
 *  - quem é o controlador: razão social e CNPJ (hoje só "Pura Web", Curitiba);
 *  - o prazo de guarda dos contatos do diagnóstico (o código não apaga nada);
 *  - o site não tem aviso de cookies: Analytics e Ads gravam cookies sem pedir
 *    consentimento. Avaliar com um profissional se precisa de banner;
 *  - uma revisão jurídica do texto inteiro.
 */

const CAMINHO = "/privacidade/";
const TITULO = "Política de Privacidade | Pura Web";
const DESCRICAO =
  "Como a Pura Web trata os seus dados pessoais no site e no diagnóstico grátis: o que coletamos, para quê, com quem compartilhamos e como você pode controlar.";

/** Data da última revisão do texto, em extenso */
const ATUALIZADA_EM = "20 de dezembro de 2026";

export const metadata: Metadata = paginaMetadata({ titulo: TITULO, descricao: DESCRICAO, caminho: CAMINHO });

const jsonLd = [
  {
    "@type": "WebPage",
    "@id": `${SITE_URL}${CAMINHO}#pagina`,
    url: `${SITE_URL}${CAMINHO}`,
    name: TITULO,
    description: DESCRICAO,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    dateModified: "2026-12-20",
  },
  breadcrumbLd([{ nome: "Política de privacidade", caminho: CAMINHO }]),
];

export default function PrivacidadePage() {
  return (
    <PaginaInterna jsonLd={jsonLd}>
      <Topo
        subtitulo="Seus dados"
        titulo={
          <>
            Política de <span className="lv-destaque">privacidade</span>
          </>
        }
        abertura="O que a Pura Web faz com os dados de quem visita o site e pede o diagnóstico grátis, em linguagem simples."
        menor
      />

      <Secao id="politica" fundo="branco" estreita>
        <div className="pg-prosa">
          <p className="pg-data">Atualizada em {ATUALIZADA_EM}.</p>

          <p>
            Esta política explica quais dados pessoais a Pura Web coleta quando você usa o site puraweb.com.br e o
            diagnóstico grátis, para que usamos, com quem compartilhamos e como você pode controlar tudo isso. Ela segue
            a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).
          </p>

          <h2>Quem é o responsável pelos dados</h2>
          <p>
            A Pura Web, agência de Curitiba (PR), é a responsável (controladora) pelos dados descritos aqui. Para
            qualquer assunto sobre os seus dados, fale com a gente em{" "}
            <a href="mailto:contato@puraweb.com.br">contato@puraweb.com.br</a>.
          </p>

          <h2>Quais dados coletamos e para quê</h2>

          <h3>Diagnóstico grátis</h3>
          <p>
            Ao pedir o diagnóstico, você informa o endereço do seu site, o seu nome e o seu WhatsApp, e marca a
            autorização para falarmos com você. Guardamos esses dados, o texto da autorização e a data e a hora em que
            você a deu. Se você chegou por um anúncio ou uma campanha, guardamos também a origem do acesso (por exemplo, o
            nome da campanha), para saber o que funciona.
          </p>
          <p>
            Usamos esses dados para gerar o relatório do seu site e para falar com você sobre ele pelo WhatsApp. A base
            legal é o seu consentimento.
          </p>

          <h3>Conversa pelo WhatsApp</h3>
          <p>
            Os botões de WhatsApp do site abrem uma conversa com a Pura Web. O número que você usa e o que você escreve
            ficam no WhatsApp e no aparelho da nossa equipe. Usamos para responder ao seu pedido de orçamento. A base
            legal são os procedimentos preliminares de um contrato, a pedido seu.
          </p>

          <h3>Uso do site</h3>
          <p>
            Usamos o Google Analytics e o Google Ads para saber quantas pessoas visitam o site, de onde chegam, em quais
            botões clicam (como o do WhatsApp) e se os nossos anúncios funcionam. Essas ferramentas usam cookies e
            identificadores e recebem dados como as páginas visitadas, o tipo de aparelho e a localização aproximada. A
            base legal é o legítimo interesse da Pura Web em medir e melhorar o site e os anúncios.
          </p>

          <h3>Dados técnicos</h3>
          <p>
            Ao abrir o site, o seu endereço IP e informações do navegador chegam ao nosso servidor. Usamos para a
            segurança do site e para limitar pedidos repetidos do diagnóstico.
          </p>

          <h2>O relatório do diagnóstico</h2>
          <p>
            O relatório fica num endereço com um código aleatório. Ele não mostra o seu nome nem o seu WhatsApp, mas
            quem tiver o link consegue ver a análise do site. Por isso, não divulgue o link se não quiser que outras
            pessoas vejam.
          </p>

          <h2>Com quem compartilhamos</h2>
          <p>
            Não vendemos nem alugamos dados pessoais. Para o serviço funcionar, alguns dados passam por empresas que
            prestam serviços para a gente:
          </p>
          <ul>
            <li>
              <strong>Google.</strong> O diagnóstico usa o PageSpeed Insights, do Google, para medir a velocidade do
              site informado. O Google recebe o endereço do site, não o seu nome nem o seu WhatsApp. O Google Analytics e
              o Google Ads recebem os dados de navegação descritos acima.
            </li>
            <li>
              <strong>Meta (WhatsApp).</strong> Quando você conversa com a gente pelo WhatsApp, a conversa passa pela
              plataforma da Meta.
            </li>
            <li>
              <strong>Serviços da nossa operação.</strong> O contato do diagnóstico chega à nossa equipe por e-mail e por
              um aviso interno de mensagem, e fica guardado em um servidor de acesso restrito. O site fica em uma empresa
              de hospedagem.
            </li>
          </ul>
          <p>
            Algumas dessas empresas, como o Google e a Meta, tratam dados em servidores fora do Brasil. Também podemos
            compartilhar dados quando a lei ou uma autoridade exigir.
          </p>

          <h2>Por quanto tempo guardamos</h2>
          <p>
            Guardamos os seus dados pelo tempo necessário para atender o seu pedido e cumprir obrigações legais. Se você
            pedir, apagamos o seu nome e o seu WhatsApp do diagnóstico. Os dados do Google Analytics e do Google Ads
            seguem os prazos de cada ferramenta.
          </p>

          <h2>Seus direitos</h2>
          <p>Pela LGPD, você pode pedir a qualquer momento:</p>
          <ul>
            <li>a confirmação de que tratamos os seus dados;</li>
            <li>o acesso aos dados que temos sobre você;</li>
            <li>a correção de dados incompletos ou errados;</li>
            <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados fora da lei;</li>
            <li>a portabilidade dos dados;</li>
            <li>a informação sobre com quem compartilhamos os seus dados;</li>
            <li>a retirada do consentimento que você deu.</li>
          </ul>
          <p>
            Para pedir, escreva para <a href="mailto:contato@puraweb.com.br">contato@puraweb.com.br</a>. Se achar que não
            resolvemos o seu pedido, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
          </p>

          <h2>Cookies</h2>
          <p>
            O site usa cookies do Google Analytics e do Google Ads. Você pode bloquear ou apagar cookies nas
            configurações do navegador, e o Google oferece um{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout?hl=pt-BR"
              target="_blank"
              rel="noopener noreferrer"
            >
              complemento para desativar o Google Analytics
            </a>
            . Se você bloquear, o site continua funcionando.
          </p>

          <h2>Segurança</h2>
          <p>
            O site usa conexão segura (HTTPS), e os contatos do diagnóstico ficam guardados em área de acesso restrito.
            Nenhum sistema é totalmente livre de falhas: se houver um incidente que possa afetar você, vamos avisar como
            a lei determina.
          </p>

          <h2>Crianças e adolescentes</h2>
          <p>
            Os serviços da Pura Web são para empresas e profissionais. Não coletamos dados de crianças de propósito.
          </p>

          <h2>Mudanças nesta política</h2>
          <p>Quando mudarmos algo importante, atualizamos esta página e a data que aparece no topo.</p>

          <h2>Fale com a gente</h2>
          <p>
            Dúvidas ou pedidos sobre os seus dados:{" "}
            <a href="mailto:contato@puraweb.com.br">contato@puraweb.com.br</a>.
          </p>
        </div>
      </Secao>
    </PaginaInterna>
  );
}
