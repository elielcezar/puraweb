/**
 * Dados do portfólio (mesmos projetos do site elielcezar.com, com o texto na
 * voz da agência).
 *
 * As imagens estão em `public/portfolio`, já em webp e redimensionadas: o site
 * é exportado como estático (`images.unoptimized`), então o next/image serve o
 * arquivo como está. Miniatura `{id}-thumb.webp` (até 900px de largura) e
 * galeria `{id}-1.webp`, `{id}-2.webp`… (até 1600px).
 *
 * `thumbWidth`/`thumbHeight` são as dimensões reais da miniatura. No card ela é
 * recortada (object-fit: cover) numa janela de proporção fixa, então a
 * proporção não muda o layout.
 *
 * O botão "Acesse o site" só aparece quando há `link`.
 */

export interface PortfolioItem {
  id: string;
  title: string;
  /** Rótulo curto exibido no card (ex.: "Varejo", "App") */
  category: string;
  /** Imagem do card no carrossel */
  thumb: string;
  thumbWidth: number;
  thumbHeight: number;
  /** Galeria do modal */
  images: string[];
  /** Aceita HTML simples (<p>, <b>, <a>) — ver estilos em `.pf-modal-content` */
  description: string;
  link: string;
}

const BASE = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portfolio`;

/** Caminhos da miniatura e das `count` imagens da galeria de um projeto */
const img = (id: string, count: number) => ({
  thumb: `${BASE}/${id}-thumb.webp`,
  images: Array.from({ length: count }, (_, i) => `${BASE}/${id}-${i + 1}.webp`),
});

/** A descrição sem as marcas HTML, para listas de texto (home e /portfolio/) */
export const descricaoTexto = (item: PortfolioItem) =>
  item.description
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'assai',
    title: 'Assaí Atacadista',
    category: 'Varejo',
    ...img('assai', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site oficial do Assaí Atacadista, uma das maiores redes de atacarejo do Brasil. Exibe diariamente o catálogo de ofertas, notícias e conteúdos variados, e encontra automaticamente a loja mais próxima do usuário por geolocalização.</p>',
    link: 'https://www.assai.com.br/',
  },
  {
    id: 'contravencao',
    title: 'Contravenção',
    category: 'E-commerce',
    ...img('contravencao', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>O Contravenção é uma loja online de bonés e acessórios de streetwear. Possui integração com diversos meios de pagamento e Facebook Business para venda de produtos. Neste projeto, desenvolvemos o conceito da marca e programamos a loja.</p>',
    link: 'https://contravencao.com/',
  },
  {
    id: 'saturnv',
    title: 'Saturn V',
    category: 'Scrollytelling',
    ...img('saturnv', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>A história do lançamento do foguete Saturn V contada em forma de <strong>scrollytelling</strong>. São 12 capítulos de scroll, do pré-amanhecer na Plataforma até a amerissagem no Pacífico, enquanto uma cena 3D em tempo real acompanha a história. </p>',
    link: 'https://ecwd.cloud/saturnv/',
  },
  {
    id: 'retail',
    title: 'Retail Media Assaí',
    category: 'Portal',
    ...img('retail', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Portal para a venda de espaços publicitários dentro das lojas do Assaí Atacadista.</p>',
    link: 'https://megamidiagroup.com.br/retailmedia10/',
  },
  {
    id: 'fort',
    title: 'Fort Atacadista',
    category: 'Varejo',
    ...img('fort', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site da ação promocional <b>Amigo Todo Dia</b> do Fort Atacadista, com área exclusiva para clientes, formulário integrado ao CRM do Fort e notícias voltadas para diferentes ramos do comércio.</p>',
    link: 'https://www.amigotododia.com.br/',
  },
  {
    id: 'psicodelia',
    title: 'Psicodelia',
    category: 'Loja online',
    ...img('psicodelia', 2),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site de notícias sobre música eletrônica com loja de camisetas, canecas e acessórios. Criamos a <b>identidade visual</b> e o <b>layout</b>, e desenvolvemos o site em <b>WordPress</b> com <b>WooCommerce</b>.</p>',
    link: 'https://psicodelia.org/',
  },
  {
    id: 'oceanico',
    title: 'Conteúdo Oceânico',
    category: 'Site institucional',
    ...img('oceanico', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site para promoção de curso sobre produção de conteúdos longos usando IA. Um método editorial para especialistas, profissionais liberais e comunicadores de marca transformarem conhecimento em conteúdo longo.</p>',
    link: 'https://www.conteudooceanico.com.br/',
  },
  {
    id: 'dhlaw',
    title: 'DH Law',
    category: 'Site institucional',
    ...img('dhlaw', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site do escritório de advocacia DH Law, feito em <b>WordPress</b>, com versões em <b>inglês e português</b>, <b>área exclusiva para clientes</b>, equipe, áreas de atuação, contato e um blog com artigos sobre direito.</p>',
    link: 'https://dhlaw.com.br/',
  },
  {
    id: 'detail',
    title: 'Casa das Capotas',
    category: 'Site institucional',
    ...img('detail', 1),
    thumbWidth: 500,
    thumbHeight: 355,
    description: '<p>Site institucional da empresa de estética automotiva <b>Detail - Casa das Capotas</b>, feito em Next.js integrado ao WordPress, com toda a linha de serviços e as especificações dos produtos vendidos.</p>',
    link: 'https://eliel.dev/detail/',
  },
  {
    id: 'task',
    title: 'Task List',
    category: 'App',
    ...img('task', 2),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Landing page de lançamento do Task List, um app para gerenciar tarefas e equipes de reposição de produtos em supermercados. Além da página, criamos a <b>identidade visual</b> e o <b>layout</b>.</p>',
    link: 'https://ecwd.cloud/task/',
  },
  {
    id: 'fora',
    title: 'Fora dos Autos',
    category: 'Site editorial',
    ...img('fora', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Landing page de divulgação do programa <b>Fora dos Autos</b>, da <b>Gazeta do Povo</b>, com captação de leads integrada ao CRM do jornal.</p>',
    link: 'https://especiais.gazetadopovo.com.br/lp/fora-dos-autos/',
  },
  {
    id: 'chatbot',
    title: 'Chatbot + IA',
    category: 'Inteligência artificial',
    ...img('chatbot', 1),
    thumbWidth: 500,
    thumbHeight: 355,
    description: '<p>Chatbot integrado à API do ChatGPT e ao banco de dados do cliente, que responde perguntas sobre as casas e os apartamentos vendidos por uma imobiliária.</p>',
    link: 'https://ecwd.cloud/chatbot/',
  },
  {
    id: 'churrasco',
    title: 'Churrasco Assaí',
    category: 'Hotsite',
    ...img('churrasco', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Site da ação promocional do setor de carnes do Assaí Atacadista. Além de receitas e dicas de churrasco, tem o "Churrascômetro", que calcula a quantidade de carne, bebidas e outros produtos para o churrasco.</p>',
    link: 'https://www.assai.com.br/churrascoassai/',
  },
  {
    id: 'mcdonalds',
    title: "McDonald's",
    category: 'Campanha',
    ...img('mcdonalds', 1),
    thumbWidth: 900,
    thumbHeight: 639,
    description: '<p>Display animado para o McDonald\'s. A partir de um arquivo de Photoshop, a tela é desenvolvida em JavaScript e integrada ao sistema de controle de preços e produtos da loja.</p>',
    link: 'https://ecwd.cloud/mcd/',
  },
  {
    id: 'hublink',
    title: 'HubLink',
    category: 'App',
    ...img('hublink', 1),
    thumbWidth: 500,
    thumbHeight: 355,
    description: '<p>Alternativa ao LinkTree: um agregador de links com interface mais amigável e mais possibilidades de design na página.</p>',
    link: 'https://hublink.ecwd.cloud/',
  },
  {
    id: 'safe',
    title: 'Safe',
    category: 'App',
    ...img('safe', 2),
    thumbWidth: 900,
    thumbHeight: 607,
    description: '<p>Sistema de gerenciamento de senhas de vários sites e usuários, com criptografia de ponta a ponta.</p>',
    link: 'https://safe.ecwd.cloud/',
  },
  {
    id: 'scriby',
    title: 'Scriby',
    category: 'App',
    ...img('scriby', 4),
    thumbWidth: 900,
    thumbHeight: 617,
    description: '<p>CMS com <b>IA</b> e agregador de feeds de notícias. Em poucos cliques, transforma uma notícia de outro site em um conteúdo novo e original. Quando faltam pautas, oferece um chat com IA para gerar conteúdo.</p>',
    link: '',
  },
];
