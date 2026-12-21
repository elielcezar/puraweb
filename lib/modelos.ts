/**
 * Vitrine de modelos (/modelos/). Arquivo gerado a partir dos prints em public/modelos/:
 * um WebP por modelo (800 px de largura, página inteira). O número do modelo é o do
 * arquivo (modelo-012.webp = Modelo 12) e é o que o cliente cita no WhatsApp.
 *
 * `largura` e `altura` são as do WebP e servem para reservar o espaço da imagem e para
 * calcular a velocidade da rolagem do card.
 */

export type CategoriaId = "empresas" | "lojas" | "restaurantes" | "saude" | "educacao" | "imoveis" | "eventos" | "agencias" | "tecnologia" | "causas";

export const CATEGORIAS: { id: CategoriaId; nome: string }[] = [
  { id: "empresas", nome: "Empresas e serviços" },
  { id: "lojas", nome: "Lojas virtuais" },
  { id: "restaurantes", nome: "Restaurantes e alimentação" },
  { id: "saude", nome: "Saúde e bem-estar" },
  { id: "educacao", nome: "Educação e cursos" },
  { id: "imoveis", nome: "Imóveis e arquitetura" },
  { id: "eventos", nome: "Eventos e lazer" },
  { id: "agencias", nome: "Agências e criativos" },
  { id: "tecnologia", nome: "Tecnologia e apps" },
  { id: "causas", nome: "Causas e ONGs" },
];

export interface Modelo {
  id: number;
  arquivo: string;
  titulo: string;
  categoria: CategoriaId;
  largura: number;
  altura: number;
}

export const MODELOS: Modelo[] = [
  { id: 1, arquivo: "modelo-001.webp", titulo: "Apoio financeiro", categoria: "empresas", largura: 800, altura: 1956 },
  { id: 3, arquivo: "modelo-003.webp", titulo: "Consultoria e finanças", categoria: "empresas", largura: 800, altura: 5595 },
  { id: 4, arquivo: "modelo-004.webp", titulo: "Corporativo e investimentos", categoria: "empresas", largura: 800, altura: 1406 },
  { id: 6, arquivo: "modelo-006.webp", titulo: "Empresa de soluções digitais", categoria: "empresas", largura: 800, altura: 1642 },
  { id: 7, arquivo: "modelo-007.webp", titulo: "Empresa de tecnologia", categoria: "empresas", largura: 800, altura: 2876 },
  { id: 8, arquivo: "modelo-008.webp", titulo: "Empresa em página única", categoria: "empresas", largura: 800, altura: 2494 },
  { id: 9, arquivo: "modelo-009.webp", titulo: "Empresa moderna", categoria: "empresas", largura: 800, altura: 3047 },
  { id: 10, arquivo: "modelo-010.webp", titulo: "Escritório profissional", categoria: "empresas", largura: 800, altura: 1526 },
  { id: 11, arquivo: "modelo-011.webp", titulo: "Marketing para lojistas", categoria: "empresas", largura: 800, altura: 2832 },
  { id: 12, arquivo: "modelo-012.webp", titulo: "Negócios e consultoria", categoria: "empresas", largura: 800, altura: 2576 },
  { id: 13, arquivo: "modelo-013.webp", titulo: "Pesquisa e inovação", categoria: "empresas", largura: 800, altura: 3856 },
  { id: 14, arquivo: "modelo-014.webp", titulo: "Serviços financeiros", categoria: "empresas", largura: 800, altura: 2415 },
  { id: 18, arquivo: "modelo-018.webp", titulo: "Cosméticos naturais", categoria: "lojas", largura: 800, altura: 2465 },
  { id: 19, arquivo: "modelo-019.webp", titulo: "Eletrônicos e acessórios", categoria: "lojas", largura: 800, altura: 2475 },
  { id: 20, arquivo: "modelo-020.webp", titulo: "Floricultura", categoria: "lojas", largura: 800, altura: 2064 },
  { id: 21, arquivo: "modelo-021.webp", titulo: "Joalheria", categoria: "lojas", largura: 800, altura: 4175 },
  { id: 23, arquivo: "modelo-023.webp", titulo: "Livraria online", categoria: "lojas", largura: 800, altura: 1664 },
  { id: 24, arquivo: "modelo-024.webp", titulo: "Loja de decoração", categoria: "lojas", largura: 800, altura: 1756 },
  { id: 25, arquivo: "modelo-025.webp", titulo: "Loja de departamentos", categoria: "lojas", largura: 800, altura: 2001 },
  { id: 26, arquivo: "modelo-026.webp", titulo: "Loja de eletrônicos", categoria: "lojas", largura: 800, altura: 3284 },
  { id: 27, arquivo: "modelo-027.webp", titulo: "Loja de moda", categoria: "lojas", largura: 800, altura: 2540 },
  { id: 28, arquivo: "modelo-028.webp", titulo: "Loja de móveis", categoria: "lojas", largura: 800, altura: 3560 },
  { id: 29, arquivo: "modelo-029.webp", titulo: "Loja de roupas", categoria: "lojas", largura: 800, altura: 3302 },
  { id: 30, arquivo: "modelo-030.webp", titulo: "Moda e eletrônicos", categoria: "lojas", largura: 800, altura: 2031 },
  { id: 31, arquivo: "modelo-031.webp", titulo: "Moda e liquidação", categoria: "lojas", largura: 800, altura: 4715 },
  { id: 32, arquivo: "modelo-032.webp", titulo: "Moda esportiva", categoria: "lojas", largura: 800, altura: 4491 },
  { id: 33, arquivo: "modelo-033.webp", titulo: "Moda feminina", categoria: "lojas", largura: 800, altura: 6940 },
  { id: 34, arquivo: "modelo-034.webp", titulo: "Supermercado online", categoria: "lojas", largura: 800, altura: 3616 },
  { id: 35, arquivo: "modelo-035.webp", titulo: "Tecnologia e celulares", categoria: "lojas", largura: 800, altura: 4341 },
  { id: 36, arquivo: "modelo-036.webp", titulo: "Venda de livro", categoria: "lojas", largura: 800, altura: 3380 },
  { id: 37, arquivo: "modelo-037.webp", titulo: "Ótica", categoria: "lojas", largura: 800, altura: 1590 },
  { id: 38, arquivo: "modelo-038.webp", titulo: "Food truck", categoria: "restaurantes", largura: 800, altura: 2629 },
  { id: 39, arquivo: "modelo-039.webp", titulo: "Lanchonete", categoria: "restaurantes", largura: 800, altura: 2948 },
  { id: 40, arquivo: "modelo-040.webp", titulo: "Livro de alimentação saudável", categoria: "restaurantes", largura: 800, altura: 3922 },
  { id: 41, arquivo: "modelo-041.webp", titulo: "Livro de culinária", categoria: "restaurantes", largura: 800, altura: 4652 },
  { id: 42, arquivo: "modelo-042.webp", titulo: "Produtos orgânicos", categoria: "restaurantes", largura: 800, altura: 2254 },
  { id: 43, arquivo: "modelo-043.webp", titulo: "Restaurante", categoria: "restaurantes", largura: 800, altura: 3622 },
  { id: 44, arquivo: "modelo-044.webp", titulo: "Restaurante gourmet", categoria: "restaurantes", largura: 800, altura: 450 },
  { id: 45, arquivo: "modelo-045.webp", titulo: "Restaurante oriental", categoria: "restaurantes", largura: 800, altura: 2261 },
  { id: 46, arquivo: "modelo-046.webp", titulo: "Coach de vida", categoria: "saude", largura: 800, altura: 4442 },
  { id: 47, arquivo: "modelo-047.webp", titulo: "Estúdio de beleza", categoria: "saude", largura: 800, altura: 2158 },
  { id: 48, arquivo: "modelo-048.webp", titulo: "Estúdio de pilates", categoria: "saude", largura: 800, altura: 2882 },
  { id: 49, arquivo: "modelo-049.webp", titulo: "Estúdio de yoga", categoria: "saude", largura: 800, altura: 2739 },
  { id: 50, arquivo: "modelo-050.webp", titulo: "Gestação e maternidade", categoria: "saude", largura: 800, altura: 2668 },
  { id: 51, arquivo: "modelo-051.webp", titulo: "Nutricionista", categoria: "saude", largura: 800, altura: 4768 },
  { id: 52, arquivo: "modelo-052.webp", titulo: "Personal trainer", categoria: "saude", largura: 800, altura: 6434 },
  { id: 53, arquivo: "modelo-053.webp", titulo: "Produtos naturais", categoria: "saude", largura: 800, altura: 2020 },
  { id: 54, arquivo: "modelo-054.webp", titulo: "Salão de beleza", categoria: "saude", largura: 800, altura: 3311 },
  { id: 55, arquivo: "modelo-055.webp", titulo: "Coach e infoprodutos", categoria: "educacao", largura: 800, altura: 5613 },
  { id: 56, arquivo: "modelo-056.webp", titulo: "Curso de desenvolvimento web", categoria: "educacao", largura: 800, altura: 1726 },
  { id: 57, arquivo: "modelo-057.webp", titulo: "Curso online de programação", categoria: "educacao", largura: 800, altura: 2660 },
  { id: 58, arquivo: "modelo-058.webp", titulo: "Cursos online", categoria: "educacao", largura: 800, altura: 2177 },
  { id: 59, arquivo: "modelo-059.webp", titulo: "Escola de idiomas", categoria: "educacao", largura: 800, altura: 2948 },
  { id: 60, arquivo: "modelo-060.webp", titulo: "Escola infantil", categoria: "educacao", largura: 800, altura: 3841 },
  { id: 61, arquivo: "modelo-061.webp", titulo: "Workshop de fotografia", categoria: "educacao", largura: 800, altura: 4678 },
  { id: 63, arquivo: "modelo-063.webp", titulo: "Imobiliária", categoria: "imoveis", largura: 800, altura: 2622 },
  { id: 65, arquivo: "modelo-065.webp", titulo: "Reformas e construção", categoria: "imoveis", largura: 800, altura: 2296 },
  { id: 66, arquivo: "modelo-066.webp", titulo: "Casamento", categoria: "eventos", largura: 800, altura: 4049 },
  { id: 67, arquivo: "modelo-067.webp", titulo: "Ciclismo e aventura", categoria: "eventos", largura: 800, altura: 2869 },
  { id: 68, arquivo: "modelo-068.webp", titulo: "DJ e música", categoria: "eventos", largura: 800, altura: 3655 },
  { id: 69, arquivo: "modelo-069.webp", titulo: "Estação de esqui", categoria: "eventos", largura: 800, altura: 3108 },
  { id: 70, arquivo: "modelo-070.webp", titulo: "Organização de eventos", categoria: "eventos", largura: 800, altura: 2161 },
  { id: 71, arquivo: "modelo-071.webp", titulo: "Pousada na montanha", categoria: "eventos", largura: 800, altura: 2416 },
  { id: 72, arquivo: "modelo-072.webp", titulo: "Pousada no campo", categoria: "eventos", largura: 800, altura: 2581 },
  { id: 73, arquivo: "modelo-073.webp", titulo: "Surf e pranchas", categoria: "eventos", largura: 800, altura: 2552 },
  { id: 75, arquivo: "modelo-075.webp", titulo: "Agência de ideias", categoria: "agencias", largura: 800, altura: 2575 },
  { id: 76, arquivo: "modelo-076.webp", titulo: "Agência de inovação", categoria: "agencias", largura: 800, altura: 4108 },
  { id: 77, arquivo: "modelo-077.webp", titulo: "Agência de marketing", categoria: "agencias", largura: 800, altura: 3711 },
  { id: 78, arquivo: "modelo-078.webp", titulo: "Agência de marketing digital", categoria: "agencias", largura: 800, altura: 4863 },
  { id: 79, arquivo: "modelo-079.webp", titulo: "Agência de soluções digitais", categoria: "agencias", largura: 800, altura: 4040 },
  { id: 80, arquivo: "modelo-080.webp", titulo: "Agência digital", categoria: "agencias", largura: 800, altura: 1934 },
  { id: 81, arquivo: "modelo-081.webp", titulo: "Estúdio criativo minimalista", categoria: "agencias", largura: 800, altura: 1654 },
  { id: 82, arquivo: "modelo-082.webp", titulo: "Estúdio de animação", categoria: "agencias", largura: 800, altura: 2430 },
  { id: 83, arquivo: "modelo-083.webp", titulo: "Estúdio de design", categoria: "agencias", largura: 800, altura: 5682 },
  { id: 84, arquivo: "modelo-084.webp", titulo: "Portfólio de arte 3D", categoria: "agencias", largura: 800, altura: 2056 },
  { id: 85, arquivo: "modelo-085.webp", titulo: "Portfólio de design", categoria: "agencias", largura: 800, altura: 2481 },
  { id: 86, arquivo: "modelo-086.webp", titulo: "Portfólio de UX e UI", categoria: "agencias", largura: 800, altura: 2032 },
  { id: 87, arquivo: "modelo-087.webp", titulo: "Aplicativo de pagamentos", categoria: "tecnologia", largura: 800, altura: 2809 },
  { id: 88, arquivo: "modelo-088.webp", titulo: "Curso de inteligência artificial", categoria: "tecnologia", largura: 800, altura: 4572 },
  { id: 89, arquivo: "modelo-089.webp", titulo: "Empresa de software", categoria: "tecnologia", largura: 800, altura: 1323 },
  { id: 91, arquivo: "modelo-091.webp", titulo: "Inteligência artificial", categoria: "tecnologia", largura: 800, altura: 2412 },
  { id: 92, arquivo: "modelo-092.webp", titulo: "Landing page de aplicativo", categoria: "tecnologia", largura: 800, altura: 4863 },
  { id: 93, arquivo: "modelo-093.webp", titulo: "Plataforma de software (SaaS)", categoria: "tecnologia", largura: 800, altura: 4748 },
  { id: 94, arquivo: "modelo-094.webp", titulo: "Realidade virtual", categoria: "tecnologia", largura: 800, altura: 5649 },
  { id: 95, arquivo: "modelo-095.webp", titulo: "Software house", categoria: "tecnologia", largura: 800, altura: 4025 },
  { id: 97, arquivo: "modelo-097.webp", titulo: "ONG e causas sociais", categoria: "causas", largura: 800, altura: 1848 },
];

/*
 * FORA DA VITRINE POR ENQUANTO (prints a refazer): modelos 2, 5, 15, 16, 17, 22, 62, 64, 74, 90 e 96.
 * Os arquivos antigos estão em "Marketing Digital/modelos-vitrine/em-revisao/". Para voltar: coloque o novo
 * print em public/modelos/ com o mesmo nome (modelo-NNN.webp, 800 px de largura), confira largura/altura
 * e cole a linha de volta na lista acima (o número do modelo é o do arquivo e não deve mudar).
 */
// { id: 2, arquivo: "modelo-002.webp", titulo: "Consultoria de negócios", categoria: "empresas", largura: 800, altura: 1668 },
// { id: 5, arquivo: "modelo-005.webp", titulo: "Empresa de serviços", categoria: "empresas", largura: 800, altura: 2862 },
// { id: 15, arquivo: "modelo-015.webp", titulo: "Artesanato e decoração", categoria: "lojas", largura: 800, altura: 4258 },
// { id: 16, arquivo: "modelo-016.webp", titulo: "Beleza e perfumaria", categoria: "lojas", largura: 800, altura: 5740 },
// { id: 17, arquivo: "modelo-017.webp", titulo: "Casa e utilidades", categoria: "lojas", largura: 800, altura: 2828 },
// { id: 22, arquivo: "modelo-022.webp", titulo: "Joias e acessórios", categoria: "lojas", largura: 800, altura: 3187 },
// { id: 62, arquivo: "modelo-062.webp", titulo: "Escritório de arquitetura", categoria: "imoveis", largura: 800, altura: 4470 },
// { id: 64, arquivo: "modelo-064.webp", titulo: "Imobiliária de luxo", categoria: "imoveis", largura: 800, altura: 4058 },
// { id: 74, arquivo: "modelo-074.webp", titulo: "Agência criativa", categoria: "agencias", largura: 800, altura: 3015 },
// { id: 90, arquivo: "modelo-090.webp", titulo: "Experiências digitais", categoria: "tecnologia", largura: 800, altura: 6003 },
// { id: 96, arquivo: "modelo-096.webp", titulo: "Campanha ambiental", categoria: "causas", largura: 800, altura: 450 },
