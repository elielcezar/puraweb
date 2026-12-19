# Pura Web

Site institucional da **Pura Web** (puraweb.com.br), agência de Curitiba que cria sites profissionais, landing pages e lojas online para pequenas empresas, com **pagamento único** (sem mensalidade).

O repositório tem duas partes independentes:

| Parte | O que é | Onde roda |
|-------|---------|-----------|
| **Site** (raiz) | Next.js 16 exportado como HTML estático | Hostgator (hospedagem compartilhada, via FTP) |
| **API do diagnóstico** (`diagnostico-api/`) | Serviço Node que analisa o site do visitante | VPS, em `api.puraweb.com.br` (PM2 + nginx) |

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)

**Contato:** WhatsApp (41) 99507-7950 · contato@puraweb.com.br

> **Atenção, Next.js 16:** esta versão tem mudanças que quebram APIs antigas. Antes de mexer em convenções do framework (rotas, metadados, config), leia o guia em `node_modules/next/dist/docs/`. O [AGENTS.md](AGENTS.md) repete esse aviso.

---

## Rotas

| Rota | Arquivo | Para que serve |
|------|---------|----------------|
| `/` | [app/page.tsx](app/page.tsx) | Home institucional |
| `/loja-online/` | [app/loja-online/page.tsx](app/loja-online/page.tsx) | Landing de lojas online (a partir de R$ 1.200, pagamento único). Destino dos anúncios do Google Ads |
| `/diagnostico/` | [app/diagnostico/page.tsx](app/diagnostico/page.tsx) | Diagnóstico grátis do site do visitante |
| `/modelos` | [app/modelos/page.tsx](app/modelos/page.tsx) | Fora de uso: `noindex` e fora do sitemap |
| `/sitemap.xml` | [app/sitemap.ts](app/sitemap.ts) | Estático (`force-static`). Lista `/`, `/diagnostico/` e `/loja-online/` |

Os endereços oficiais de `/diagnostico/` e `/loja-online/` terminam em barra. O [public/.htaccess](public/.htaccess) cuida disso: força `https` sem `www`, abre os `.html` certos e redireciona o endereço antigo `/loja-virtual/` para `/loja-online/` com 301 (mantendo `?gclid=`). Ele vai para o servidor junto com o build e **substitui** o `.htaccess` que estiver lá.

### Home

Ordem das seções em [app/page.tsx](app/page.tsx):

`Header` → `Hero` → `WhyChooseUs` (`#sobre`) → `Features` → `Credibility` → `Prevention` (escolha do modelo) → `Portfolio` (`#portfolio`) → `Numbers` → `Testimonials` → `DiagnosticoChamada` (`#diagnostico`) → `FAQ` (`#faq`) → `BrandsCarousel` (`#brands`) → `Footer` (`#contato`)

O menu do [Header](components/Header.tsx) leva a Quem Somos, Portfólio, Como Funciona? (FAQ), Contato (rodapé), Loja online e ao botão "Teste seu site" (diagnóstico).

Dados que ficam fora dos componentes: [lib/portfolio.ts](lib/portfolio.ts) (projetos do portfólio, com imagens em `public/portfolio/`), [lib/depoimentos.ts](lib/depoimentos.ts) (usado na home e na loja online) e [lib/contact.ts](lib/contact.ts) (WhatsApp e `asset()`).

---

## Stack

| Área | Tecnologias |
|------|-------------|
| Framework | Next.js 16 (App Router, `output: 'export'`), React 18, TypeScript 5.8 |
| Estilo | Tailwind CSS 3.4, shadcn/ui sobre Radix UI, CSS próprio por seção (`Hero.css`, `LojaVirtual.css`, `Diagnostico.css`…) |
| Interação | Framer Motion (entrada ao rolar), Embla Carousel + Autoplay (carrossel e modal do Portfólio) |
| Formulários | O formulário do diagnóstico é controlado à mão em [Diagnostico.tsx](components/Diagnostico/Diagnostico.tsx). `react-hook-form` e `zod` só são usados pelo componente genérico `components/ui/form.tsx` |
| Ícones | Lucide React, React Icons e Font Awesome (CDN, para o ícone do WhatsApp) |
| API do diagnóstico | Node 22+ puro (sem framework); única dependência: `nodemailer` |

---

## Estrutura

```
.
├── app/                      # Rotas (App Router), layout raiz, globals.css, sitemap
├── components/
│   ├── ui/                   # shadcn/ui + H2.tsx (título com linha decorativa)
│   ├── Diagnostico/          # Página do diagnóstico (formulário + relatório)
│   ├── LojaVirtual/          # Landing /loja-online
│   ├── Portfolio/            # Carrossel e modal do portfólio
│   └── Hero, Header, Footer, Features, FAQ, Numbers, Testimonials, ...
├── lib/                      # Dados e helpers (contact, portfolio, depoimentos, diagnostico, utils)
├── hooks/                    # use-mobile, use-toast
├── utils/helpers.ts          # scrollToSection()
├── public/                   # Imagens, favicon, og-v2.jpg, .htaccess, robots.txt
├── diagnostico-api/          # Serviço do diagnóstico (ver abaixo)
└── .github/workflows/        # deploy.yml (build + FTP)
```

---

## Rodar localmente

Requer Node 22 (o mesmo do deploy).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # gera o site estático em out/
npx tsc --noEmit     # checagem de tipos
```

Para testar o formulário do diagnóstico, a página precisa conversar com uma API:

- **API de produção:** ela só aceita requisições vindas de `puraweb.com.br` e `localhost:3013` (CORS). Rode o site na porta 3013: `npm run dev -- -p 3013`.
- **API local:** `cd diagnostico-api && npm install && npm start` (porta 3020) e, no site, `NEXT_PUBLIC_DIAGNOSTICO_API=http://localhost:3020 npm run dev`.

> `npm run lint` não funciona hoje: o Next 16 removeu o comando `next lint` e o projeto não tem configuração do ESLint. Use `npx tsc --noEmit`.

### Variáveis de ambiente do site

| Variável | Para que serve |
|----------|----------------|
| `NEXT_PUBLIC_BASE_PATH` | Prefixo quando o site roda em subpasta. Vazio em produção |
| `NEXT_PUBLIC_DIAGNOSTICO_API` | Endereço da API do diagnóstico. Padrão: `https://api.puraweb.com.br` |

---

## Build e deploy

### Site

Todo push na `main` dispara [deploy.yml](.github/workflows/deploy.yml): `npm ci` → `npm run build` → envio da pasta `out/` por **FTPS** para a Hostgator (a hospedagem compartilhada não aceita SSH). A action guarda um arquivo de estado no servidor e, nos deploys seguintes, envia só o que mudou e apaga o que saiu do build.

Secrets do repositório: `HOSTGATOR_SSH_HOST`, `HOSTGATOR_SSH_USERNAME`, `HOSTGATOR_SSH_PASSWORD` (os nomes dizem SSH, mas guardam os dados do FTP), `HOSTGATOR_DEPLOY_PATH` e, opcionalmente, `NEXT_PUBLIC_BASE_PATH`.

Como é export estático, não há servidor Node, rotas de API nem `next/image` otimizado (`images.unoptimized`). Tudo que for dinâmico vai para a API do diagnóstico.

### API do diagnóstico

```bash
bash diagnostico-api/deploy.sh   # no Git Bash, na raiz do projeto
```

O script envia o código por SSH para a VPS, roda `npm ci --omit=dev` e reinicia o processo no PM2 (`diagnostico`). O `.env` (chaves e senhas) e a pasta de dados (relatórios e contatos) ficam **só no servidor**. O modelo do `.env` está em [diagnostico-api/.env.example](diagnostico-api/.env.example).

---

## Diagnóstico grátis

Fluxo: o visitante informa o site, o nome e o WhatsApp (com aceite) em `/diagnostico/` → a página chama `POST /diagnosticos` e recebe um `id` → consulta `GET /diagnosticos/:id` a cada ~2,5 s até o relatório ficar `pronto` → mostra o resultado em linguagem simples, sem termos técnicos. O endereço do relatório é `/diagnostico/?id=...`.

| Endpoint | O que faz |
|----------|-----------|
| `POST /diagnosticos` | Valida o pedido e responde `202 { id }`. A análise (~1 min) roda em segundo plano |
| `GET /diagnosticos/:id` | Relatório com status `analisando`, `pronto` ou `erro` |
| `GET /health` | Confere se o serviço está no ar |

Módulos em [diagnostico-api/lib/](diagnostico-api/lib):

| Arquivo | Função |
|---------|--------|
| `input.js` | Valida site e contato; mensagens de erro escritas para o visitante |
| `safe-fetch.js` | GET seguro para endereços digitados: só http/https nas portas 80/443, bloqueia IPs internos (a VPS tem outros serviços) |
| `site-check.js` | O que dá para ver abrindo o site: se abre, cadeado, tags do HTML, `robots.txt`, sitemap |
| `pagespeed.js` | PageSpeed Insights do Google (mobile e desktop) |
| `report.js` | Junta tudo num relatório em português claro, com nível `ok`, `warn` ou `bad` |
| `store.js` | Grava `relatorios/<id>.json` (público, sem nome nem telefone) e `leads.jsonl` (contatos, com o texto do aceite) |
| `notify.js` | E-mail para a Pura Web com um link de WhatsApp e a mensagem pronta |
| `env.js` | Leitura do `.env` sem bibliotecas |

Proteções: limite por IP (6 por hora, 20 por dia) e total de 300 por dia, fila de até 3 análises simultâneas, campo invisível e tempo mínimo de preenchimento contra robôs, e reaproveitamento da análise do mesmo domínio por 10 minutos.

---

## Rastreamento

- **Google Analytics 4** (`G-2K60RR663P`) e **Google Ads** (`AW-1034915400`), carregados no [layout.tsx](app/layout.tsx).
- [WhatsappTracking.tsx](components/WhatsappTracking.tsx) escuta cliques em qualquer link `wa.me` (um ouvinte só, no documento). Cada clique dispara o evento `whatsapp_click` no GA4 com `link_location`, a conversão "Whatsapp (1)" do Google Ads e, se o Pixel da Meta existir, o evento `Contact`.
- **`link_location`** vem do atributo `data-wa-local` mais próximo; sem ele, do `id` da seção; sem os dois, de `header` ou `footer`. Ao criar uma seção nova com botão de WhatsApp, defina `id` ou `data-wa-local` para o relatório mostrar de onde veio o clique.
- O formulário do diagnóstico envia junto as origens da campanha (`utm_*`, `gclid`, `fbclid`).

---

## SEO

Configurado em [app/layout.tsx](app/layout.tsx) e em cada página: título, descrição, Open Graph, Twitter Card, canonical próprio e JSON-LD (`WebSite` e `ProfessionalService` na home, `Service` na loja online). O JSON-LD não traz nota nem avaliações, porque o Google não aceita avaliações publicadas pela própria empresa. A imagem de compartilhamento é `public/og-v2.jpg` (1200×630); ao trocar a arte, **troque também o nome do arquivo**, porque WhatsApp e Facebook guardam a imagem pelo endereço.

---

## Sistema de design

### Cores

Definidas em [app/globals.css](app/globals.css) e expostas no [tailwind.config.ts](tailwind.config.ts).

```css
--primary: 217 91% 18%;      /* azul escuro profundo */
--secondary: 217 91% 60%;    /* azul claro */
--neongreen: 168 80% 45%;    /* verde neon: destaque e CTA */
--neonred: 338 69% 48%;
--neonblue: 209 80% 45%;
--deepgray: 220 36% 20%;     /* textos de título */
--muted-foreground: 215 16% 47%;

/* Os quatro azuis da marca ainda estão em hex */
--darkblue: #001d4c;  --deepblue: #193061;  --blue: #0053b1;  --lightblue: #4f9ad2;
```

Use as variáveis (`text-primary`, `bg-neongreen`, `text-deepgray`) em vez de cores soltas em hex ou das cores padrão do Tailwind.

### Tipografia

O corpo usa **Inter** (via `next/font`). As fontes de destaque vêm do Google Fonts, importadas no `globals.css`:

| Classe Tailwind | Fonte | Uso |
|-----------------|-------|-----|
| `font-oswald` | Oswald | Títulos grandes, em caixa alta |
| `font-pacifico` | **Just Another Hand** | Subtítulos manuscritos. O nome da classe é antigo (era Pacifico); a fonte foi trocada |
| `font-archivo` | Archivo Black | Display |
| `font-bowlby`, `font-bowlbysc` | Bowlby One / One SC | Display alternativo |
| `font-roboto`, `font-google`, `font-stacksansnotch` | Roboto, Google Sans, Stack Sans Notch | Usos pontuais |

Padrão dos títulos de seção, usado em quase todas: um subtítulo `font-pacifico text-neongreen` (64px, 44px na vertical) sobre um `<h2>` `font-oswald` (96px no desktop, 48 a 58px no celular), com `textShadow` suave e `letterSpacing: -3px`.

### Classes utilitárias

`.btn-primary` (botão azul) e `.btn-wpp` (botão do WhatsApp) em `globals.css`. O título com linha decorativa verde é o componente [H2](components/ui/H2.tsx).

### Responsividade

Além dos breakpoints do Tailwind, o projeto usa as variantes `portrait:` e `landscape:` (orientação da tela). O celular em pé é o caso principal: boa parte do tráfego vem de anúncios.

```tsx
<div className="landscape:pt-16 portrait:flex-col portrait:px-4">
```

---

## Convenções do código

1. **Imagens e caminhos de `public/`:** use `asset('/arquivo.webp')` (de [lib/contact.ts](lib/contact.ts)) ou `` `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/arquivo.webp` ``. Um `src="/arquivo.webp"` solto quebra se o site rodar em subpasta.
2. **`'use client'`** em todo componente com estado, efeito ou evento. Carrosséis e animações são sempre client components.
3. **Links de WhatsApp:** use `WHATSAPP_URL` ou `whatsappLink(mensagem)` de [lib/contact.ts](lib/contact.ts). Não escreva o número no componente. O rastreamento só enxerga links com `wa.me/` no `href`.
4. **Animação de entrada:** Framer Motion com `whileInView` e `viewport={{ once: true }}`.
5. **Carrosséis:** Embla com `embla-carousel-autoplay`.
6. **Componentes de UI genéricos** ficam em `components/ui/`; o que é de uma página só fica na pasta dela (`Diagnostico/`, `LojaVirtual/`, `Portfolio/`).
7. **`next.config.js`:** mexa com cuidado. `output: 'export'` e `images.unoptimized` são o que permite hospedar numa hospedagem comum.

---

## Manutenção

**Adicionar uma seção à home:** crie o componente em `components/`, importe e posicione em [app/page.tsx](app/page.tsx), siga as convenções acima e dê um `id` à `<section>` (serve para o menu e para o rastreamento).

**Adicionar um projeto ao portfólio:** coloque `<id>-thumb.webp` (até 900px de largura) e `<id>-1.webp`, `<id>-2.webp`… (até 1600px) em `public/portfolio/` e inclua o item em [lib/portfolio.ts](lib/portfolio.ts). O botão "Acesse o site" só aparece quando o item tem `link`.

**Mudar um preço:** ele está escrito em mais de um lugar, então busque o valor no projeto inteiro. Hoje: R$ 490 (sites) no `DESCRIPTION` e no `priceRange` do [layout.tsx](app/layout.tsx) e no [FAQ](components/FAQ.tsx); R$ 1.200 (loja online) no `DESCRIPTION` e no JSON-LD de [app/loja-online/page.tsx](app/loja-online/page.tsx) e em [LojaVirtual.tsx](components/LojaVirtual/LojaVirtual.tsx).

**Nova página:** crie `app/<rota>/page.tsx` com `metadata` e `canonical` próprios, adicione ao [sitemap](app/sitemap.ts) e, se o endereço terminar em barra, crie a regra de reescrita no [.htaccess](public/.htaccess) (o servidor devolve 403 em pastas sem ela).

---

## Licença

Propriedade da Pura Web. Todos os direitos reservados.

*Documentação atualizada em dezembro/2026.*
