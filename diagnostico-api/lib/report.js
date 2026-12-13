/**
 * Junta o que o servidor viu (site-check.js) com o teste do Google
 * (pagespeed.js) num relatório em linguagem simples, para o dono do site.
 * Cada item tem um nível: "bad" (problema), "warn" (atenção) ou "ok".
 *
 * Os campos "hook" são o gancho da mensagem de WhatsApp que vai no e-mail
 * para a Pura Web: publicReport() tira esses campos antes de salvar.
 */

const secs = (ms) => (ms / 1000).toFixed(1).replace(".", ",");
const megabytes = (bytes) => (bytes / 1_000_000).toFixed(1).replace(".", ",");
const truncate = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const TIPS = {
  imagens: ["Imagens pesadas", "As fotos do site são maiores do que precisam ser. Dá para deixá-las bem mais leves sem perder qualidade."],
  servidor: ["Servidor lento para responder", "A hospedagem demora para começar a enviar a página. Pode ser o plano de hospedagem, a falta de cache ou excesso de plugins."],
  bloqueio: ["Arquivos que travam a abertura", "O navegador precisa baixar arquivos de estilo e de código antes de mostrar qualquer coisa na tela."],
  javascript: ["Código em excesso", "O site carrega programas (scripts) que esta página não usa."],
  processamento: ["Muito trabalho para o celular", "O celular precisa processar muito código enquanto o site carrega, e a tela fica travada nesse tempo."],
  css: ["Estilos em excesso", "O site carrega regras de visual (CSS) que esta página não usa."],
  fontes: ["Fontes atrasam o texto", "O texto só aparece depois que as fontes terminam de baixar."],
  terceiros: ["Ferramentas de terceiros", "Chats, pixels, mapas e outros serviços externos estão pesando no carregamento."],
  cache: ["Arquivos sem cache", "Quem volta ao site baixa tudo de novo, porque os arquivos não ficam guardados no navegador."],
  destaque: ["Imagem principal demora a aparecer", "A maior imagem do topo da página começa a carregar tarde demais."],
  redirecionamentos: ["Redirecionamentos no caminho", "O endereço passa por redirecionamentos antes de abrir a página, e cada um custa tempo."],
};

const GENERIC_TITLES = new Set([
  "home", "inicio", "pagina inicial", "index", "site", "meu site", "novo site", "untitled", "sem titulo",
  "document", "bem-vindo", "bem vindo", "welcome", "default", "wordpress", "just another wordpress site",
  "my wordpress blog", "react app", "vite + react", "my site", "nova pagina", "teste", "loja",
]);

function speedInfo(psi) {
  const score = psi?.scores?.performance;
  if (typeof score !== "number") return null;
  const level = score >= 90 ? "ok" : score >= 50 ? "warn" : "bad";
  const { lcp, tbt } = psi.metrics;

  let text;
  if (lcp == null) text = `Nota ${score} de 100 no teste do Google.`;
  else if (lcp <= 2500 && tbt != null && tbt > 600) {
    text = `O conteúdo aparece rápido (${secs(lcp)} s), mas a tela fica travada por cerca de ${secs(tbt)} s enquanto o site termina de carregar.`;
  } else if (lcp <= 2500) text = `O conteúdo principal aparece em ${secs(lcp)} s. O Google recomenda até 2,5 s.`;
  else if (lcp <= 4000) text = `O conteúdo principal leva ${secs(lcp)} s para aparecer. O Google recomenda até 2,5 s.`;
  else text = `O conteúdo principal leva ${secs(lcp)} s para aparecer. Muita gente desiste antes disso, principalmente no celular.`;

  return {
    score,
    level,
    verdict: { ok: "Rápido", warn: "Pode melhorar", bad: "Lento" }[level],
    lcpMs: lcp == null ? null : Math.round(lcp),
    tbtMs: tbt == null ? null : Math.round(tbt),
    text,
  };
}

/** [texto para o cliente, gancho da mensagem] quando o site não abre */
function unreachableText(page) {
  const status = page?.status;
  if (status >= 500) {
    return [`O site respondeu com erro (código ${status}). Quem tenta entrar vê uma página de erro.`, "o seu site está mostrando uma página de erro"];
  }
  if (status === 404 || status === 410) {
    return ["O endereço abre uma página de “não encontrado” (erro 404).", "o endereço do seu site está abrindo uma página de erro"];
  }
  switch (page?.error?.code) {
    case "ENOTFOUND":
    case "EAI_AGAIN":
    case "ENODATA":
      return ["Não encontramos esse endereço na internet. Pode ser o domínio vencido ou um problema na configuração dele.", "não consegui abrir o seu site: o endereço não foi encontrado"];
    case "ECONNREFUSED":
      return ["O servidor recusou a conexão. A hospedagem pode estar fora do ar.", "o seu site está fora do ar"];
    case "ETIMEDOUT":
      return ["O site demorou mais de 20 segundos para responder. Quem tenta abrir desiste antes.", "o seu site não abriu: demorou mais de 20 segundos para responder"];
    case "EREDIRECTS":
      return ["O endereço fica preso num ciclo de redirecionamentos e a página não abre.", "o seu site fica preso num ciclo de redirecionamentos e não abre"];
    default:
      return ["Não conseguimos carregar a página inicial.", "não consegui abrir o seu site"];
  }
}

export function buildReport({ target, page, extras, mobile, desktop, psiErrors = {} }) {
  const checks = [];
  const add = (id, level, title, text, hook = null) => checks.push({ id, level, title, text, hook });

  const psi = mobile || desktop;
  const seo = psi?.seo || {};
  const html = page?.html || null;
  const hostBare = target.hostname.replace(/^www\./, "");
  const loaded = { ga: false, gtm: false, metaPixel: false, whatsapp: false };
  for (const run of [mobile, desktop]) {
    if (run) for (const key of Object.keys(loaded)) loaded[key] ||= Boolean(run.loaded?.[key]);
  }

  // O teste do Google é a referência de "abre para o visitante": um erro só
  // nosso (bloqueio do servidor do site, por exemplo) não vira problema
  const pageBroken = !page?.reachable || page.status >= 500 || page.status === 404 || page.status === 410;
  const reachable = !pageBroken || (Boolean(psi) && seo.statusOk !== false);
  const speed = { mobile: speedInfo(mobile), desktop: speedInfo(desktop) };
  const notes = [];

  if (!reachable) {
    const [text, hook] = unreachableText(page);
    add("acesso", "bad", "Seu site não abriu", text, hook);
  } else {
    // Cadeado
    if (page?.reachable) {
      if (page.certError) {
        add("https", "bad", "Problema no cadeado de segurança",
          page.certError === "CERT_HAS_EXPIRED"
            ? "O certificado de segurança (o cadeado) está vencido. O navegador mostra um alerta de “site não seguro” e muita gente desiste ali."
            : "O certificado de segurança (o cadeado) não vale para este endereço. O navegador mostra um alerta de “site não seguro” antes de abrir.",
          "o cadeado de segurança do seu site está com problema, e o navegador mostra um alerta para quem tenta entrar");
      } else if (!page.https) {
        add("https", "bad", "Site sem cadeado de segurança",
          "O site abre sem HTTPS. O Chrome mostra “Não seguro” ao lado do endereço, o que afasta clientes e prejudica a posição no Google.",
          "o seu site aparece como “Não seguro” no navegador");
      } else if (extras?.httpRedirect === "abre-sem-https") {
        add("https", "warn", "O site também abre sem cadeado",
          "Quem digita o endereço sem “https” cai numa versão sem cadeado. O certo é levar sempre para a versão segura.",
          "o seu site ainda abre sem o cadeado de segurança em alguns acessos");
      } else {
        add("https", "ok", "Cadeado de segurança (HTTPS)", "O site abre com conexão segura, como exigem o Google e os navegadores.");
      }
    } else if (seo.https === true) {
      add("https", "ok", "Cadeado de segurança (HTTPS)", "O site abre com conexão segura, como exigem o Google e os navegadores.");
    } else if (seo.https === false) {
      add("https", "bad", "Site sem cadeado de segurança",
        "O site abre sem HTTPS. O Chrome mostra “Não seguro” ao lado do endereço, o que afasta clientes e prejudica a posição no Google.",
        "o seu site aparece como “Não seguro” no navegador");
    }

    // Google pode mostrar o site?
    const noindex = html?.noindex || /\b(noindex|none)\b/i.test(page?.xRobots || "") || seo.crawlable === false;
    if (noindex) {
      add("google", "bad", "O site pede para não aparecer no Google",
        "Encontramos a instrução “noindex”, que manda o Google não mostrar o site nas buscas. Ela costuma ficar ligada por engano depois que o site fica pronto.",
        "o seu site está pedindo ao Google para não aparecer nas buscas");
    } else if (extras?.robots?.blocksAll) {
      add("google", "bad", "O site bloqueia o Google",
        "O arquivo robots.txt impede o Google de visitar as páginas, então o site não aparece direito nas buscas.",
        "o seu site está bloqueando o Google");
    } else if (html || seo.crawlable != null) {
      add("google", "ok", "Liberado para o Google", "Nada no site impede o Google de mostrar as páginas nas buscas.");
    }

    // Título
    const title = html?.title;
    if (html && !title && seo.title !== true) {
      add("titulo", "bad", "Sem título para o Google",
        "O título é o texto azul que aparece no resultado da busca. Sem ele, o Google improvisa um, quase sempre pior.",
        "o seu site está sem título no Google");
    } else if (title && (GENERIC_TITLES.has(normalize(title)) || title.length < 8 || normalize(title) === normalize(hostBare))) {
      add("titulo", "warn", "Título fraco no Google",
        `O título do site é “${title}”. Ele aparece em azul no Google e deveria dizer o que você faz e onde, por exemplo “Advocacia trabalhista em Curitiba”.`,
        "o título do seu site no Google não diz o que a empresa faz");
    } else if (title || seo.title === true) {
      add("titulo", "ok", "Título no Google", title ? `“${title}”` : "O site tem título para aparecer no Google.");
    } else if (seo.title === false) {
      add("titulo", "bad", "Sem título para o Google",
        "O título é o texto azul que aparece no resultado da busca. Sem ele, o Google improvisa um, quase sempre pior.",
        "o seu site está sem título no Google");
    }

    // Descrição
    const description = html?.description;
    if (html && !description && seo.description !== true) {
      add("descricao", "warn", "Sem descrição para o Google",
        "Sem a descrição, o Google escolhe um trecho qualquer da página para mostrar abaixo do título. Um bom texto ali aumenta os cliques.",
        "o seu site está sem descrição no Google");
    } else if (description && description.length < 50) {
      add("descricao", "warn", "Descrição curta demais",
        `A descrição que aparece no Google é “${description}”. Vale explicar melhor o que a empresa oferece e onde atende.`);
    } else if (description || seo.description === true) {
      add("descricao", "ok", "Descrição no Google", description ? `“${truncate(description, 170)}”` : "O site tem descrição para aparecer no Google.");
    } else if (seo.description === false) {
      add("descricao", "warn", "Sem descrição para o Google",
        "Sem a descrição, o Google escolhe um trecho qualquer da página para mostrar abaixo do título. Um bom texto ali aumenta os cliques.",
        "o seu site está sem descrição no Google");
    }

    // Celular
    const viewportOk = html ? Boolean(html.viewport) || seo.viewport === true : seo.viewport;
    if (viewportOk === false) {
      add("celular", "bad", "Não se adapta ao celular",
        "O site não tem o ajuste para telas pequenas: no celular ele aparece como a versão de computador encolhida, com letras minúsculas.",
        "o seu site não se adapta ao celular");
    } else if (viewportOk === true) {
      add("celular", "ok", "Ajustado para celular", "O site está configurado para telas de celular.");
    }

    // WhatsApp
    if (html?.whatsapp || loaded.whatsapp) {
      add("whatsapp", "ok", "WhatsApp no site", "Encontramos o WhatsApp no site: o cliente consegue te chamar com um toque.");
    } else if (html) {
      add("whatsapp", "warn", "Sem botão de WhatsApp",
        "Não encontramos um link para o WhatsApp na página inicial. Hoje a maioria dos clientes prefere chamar no WhatsApp a ligar ou preencher formulário.",
        "não encontrei um botão de WhatsApp no seu site");
    }

    // Medição de visitas
    const ga = html?.analytics?.ga || loaded.ga;
    const gtm = html?.analytics?.gtm || loaded.gtm;
    const pixel = html?.analytics?.metaPixel || loaded.metaPixel;
    if (ga || gtm) {
      const tools = [ga ? "Google Analytics" : "Google Tag Manager", pixel && "Pixel da Meta"].filter(Boolean).join(" e ");
      add("medicao", "ok", "Medição de visitas", `O site tem ${tools}: dá para saber quantas pessoas visitam e de onde elas vêm.`);
    } else if (html || psi) {
      add("medicao", "warn", "Sem Google Analytics",
        `${pixel ? "Encontramos o Pixel da Meta, mas não o Google Analytics." : "Não encontramos o Google Analytics."} Sem ele, você não sabe quantas pessoas visitam o site, de onde vêm nem o que fazem lá.`,
        "o seu site não tem Google Analytics, então não dá para saber quantas pessoas visitam");
    }

    // Prévia ao compartilhar
    if (html?.ogImage) {
      add("compartilhamento", "ok", "Prévia ao compartilhar", "Quando alguém manda o link do site no WhatsApp ou nas redes, aparece uma imagem de prévia.");
    } else if (html) {
      add("compartilhamento", "warn", "Sem imagem ao compartilhar",
        "Quando alguém manda o link do seu site no WhatsApp, aparece só o endereço, sem imagem de prévia. Links com imagem chamam mais atenção e recebem mais cliques.",
        "quando alguém compartilha o seu site no WhatsApp, não aparece imagem");
    }

    // Rodapé com ano antigo
    const year = html?.copyrightYear;
    if (year && year < new Date().getFullYear() - 1) {
      add("rodape", "warn", "Rodapé desatualizado",
        `O rodapé mostra “© ${year}”. Para quem visita, parece que o site está abandonado.`,
        `o rodapé do seu site ainda mostra ${year}`);
    }

    // Sitemap
    if (extras?.sitemap === true) {
      add("sitemap", "ok", "Mapa do site (sitemap)", "O site tem um sitemap, a lista de páginas que ajuda o Google a encontrar todo o conteúdo.");
    } else if (extras?.sitemap === false) {
      add("sitemap", "warn", "Sem mapa do site (sitemap)", "O sitemap é a lista de páginas que ajuda o Google a encontrar e mostrar todo o conteúdo do site.");
    }

    // Servidor sem atualização de segurança (quando ele mesmo informa a versão)
    const php = /PHP\/(\d+)\.(\d+)/i.exec(page?.poweredBy || "");
    if (php && Number(php[1]) < 8) {
      add("servidor", "bad", "Servidor desatualizado",
        `O servidor informa que usa PHP ${php[1]}.${php[2]}, uma versão que não recebe correções de segurança há anos.`,
        `o servidor do seu site usa uma versão antiga do PHP (${php[1]}.${php[2]}), sem correções de segurança`);
    }

    if (!mobile && !desktop) notes.push("Não conseguimos medir a velocidade agora: o teste do Google não respondeu para este site.");
    if (page?.reachable && !html) notes.push("O site bloqueou parte da nossa análise automática, então alguns itens ficaram de fora.");
  }

  // O que mais pesa na velocidade
  const base = mobile || desktop;
  const opportunities = (base?.opportunities || [])
    .filter((o) => TIPS[o.key])
    .map((o) => ({ key: o.key, title: TIPS[o.key][0], text: TIPS[o.key][1], savingsMs: o.savingsMs }));
  if (mobile?.bytes > 3_000_000 && opportunities.length < 4) {
    opportunities.push({
      key: "peso",
      title: "Página pesada",
      text: `Para abrir a página inicial, o celular baixa ${megabytes(mobile.bytes)} MB. Numa conexão 4G fraca, isso faz diferença.`,
      savingsMs: 0,
    });
  }
  if (mobile?.metrics?.cls > 0.1 && opportunities.length < 4) {
    opportunities.push({
      key: "layout",
      title: "Conteúdo pulando na tela",
      text: "Partes do site mudam de lugar enquanto carregam, o que atrapalha a leitura e causa cliques errados.",
      savingsMs: 0,
    });
  }

  const order = { bad: 0, warn: 1, ok: 2 };
  checks.sort((a, b) => order[a.level] - order[b.level]);

  const levels = [...checks.map((c) => c.level), speed.mobile?.level, speed.desktop?.level].filter(Boolean);
  const bad = levels.filter((l) => l === "bad").length;
  const warn = levels.filter((l) => l === "warn").length;
  const ok = levels.filter((l) => l === "ok").length;

  let headline;
  if (!reachable) headline = "Não conseguimos abrir o seu site.";
  else if (bad === 1) headline = "Encontramos 1 problema que pode estar afastando clientes.";
  else if (bad > 1) headline = `Encontramos ${bad} problemas que podem estar afastando clientes.`;
  else if (warn === 1) headline = "O seu site está no caminho certo, mas tem 1 ponto para melhorar.";
  else if (warn > 1) headline = `O seu site está no caminho certo, mas tem ${warn} pontos para melhorar.`;
  else headline = "O seu site está em ótima forma. Parabéns!";

  // Gancho da mensagem: o que mais pesa para o cliente
  let hook;
  const firstBad = checks.find((c) => c.level === "bad" && c.hook);
  if (!reachable) hook = checks[0].hook;
  else if (speed.mobile?.level === "bad" && speed.mobile.lcpMs > 2500) {
    hook = `no celular, o seu site leva cerca de ${secs(speed.mobile.lcpMs)} segundos para mostrar o conteúdo principal`;
  } else if (firstBad) hook = firstBad.hook;
  else if (speed.mobile && speed.mobile.level !== "ok") {
    hook = `dá para deixar o seu site mais rápido no celular (hoje a nota no teste do Google é ${speed.mobile.score} de 100)`;
  } else {
    hook = checks.find((c) => c.level === "warn" && c.hook)?.hook
      || "o seu site está bem cuidado, mas vi alguns ajustes que podem trazer mais contatos";
  }

  return {
    site: { url: target.href, host: target.hostname, finalUrl: page?.finalUrl || psi?.finalUrl || null },
    reachable,
    speed,
    checks,
    opportunities,
    images: { screenshot: mobile?.screenshot || null, filmstrip: mobile?.filmstrip || [] },
    summary: { bad, warn, ok, headline },
    notes,
    hook,
    info: {
      platform: page?.platform || null,
      server: page?.server || null,
      poweredBy: page?.poweredBy || null,
      status: page?.status ?? null,
      error: page?.error || null,
      psiErrors,
      lighthouse: psi?.lighthouse || null,
    },
  };
}

/** O que fica salvo e qualquer pessoa com o link vê: sem ganchos nem dados internos */
export function publicReport(report) {
  const { hook, info, ...rest } = report;
  return { ...rest, checks: (report.checks || []).map(({ hook: _hook, ...check }) => check) };
}
