// HTML shell of the documentation site. Every internal URL is relative to the
// page, so the output works at any base path, from a local server and from
// file:// alike.
import path from "node:path";
import { escapeHtml } from "./markdown.mjs";

export const REPO_URL = "https://github.com/bernardopg/ioruba";
export const RELEASES_URL = `${REPO_URL}/releases/latest`;

export const strings = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    skip: "Skip to content",
    docs: "Docs",
    menu: "Menu",
    search: "Search docs",
    searchPlaceholder: "Search guides, commands, boards…",
    searchEmpty: "No page matches",
    searchHint: "Type at least two letters",
    theme: "Toggle light and dark theme",
    onThisPage: "On this page",
    edit: "Edit this page on GitHub",
    download: "Download",
    language: "Português",
    languageLabel: "Ler em português",
    home: "Documentation home",
    footerLine: "Ioruba turns an Arduino and three knobs into a desk-side audio instrument.",
    source: "Source",
    releases: "Releases",
    sponsor: "Sponsor",
    license: "MIT licensed",
    copy: "Copy",
    copied: "Copied",
    notFoundTitle: "Signal lost",
    notFoundBody: "No page answers on this channel. It may have moved when the documentation was reorganised.",
    notFoundHome: "Back to the documentation home",
    hero: {
      eyebrow: "Open-source hardware + desktop app",
      title: "Your desktop audio, on real knobs.",
      lead: "Ioruba turns an Arduino Nano and three potentiometers into a tactile mixer for master volume, apps and microphone. Firmware, a Tauri desktop app and native audio backends, documented end to end.",
      primary: "Download the app",
      secondary: "Quick start",
      tertiary: "Build the controller",
      status: "Link established",
      platforms: "Linux · Windows · macOS",
    },
    channels: [
      {
        id: "CH 1",
        name: "Build",
        blurb: "Wire three potentiometers, flash the firmware, see the first frames.",
        links: [
          ["Hardware setup", "guides/hardware-setup.html"],
          ["Arduino Nano setup", "root/NANO_SETUP.html"],
          ["Quick start", "root/QUICKSTART.html"],
        ],
      },
      {
        id: "CH 2",
        name: "Configure",
        blurb: "Map each knob to the master output, an application or a microphone.",
        links: [
          ["Profile examples", "guides/profile-examples.html"],
          ["Audio backend contract", "guides/audio-backend-contract.html"],
          ["Project overview", "root/README.html"],
        ],
      },
      {
        id: "CH 3",
        name: "Diagnose",
        blurb: "Read the serial link, the audio backend and the watch log when something is silent.",
        links: [
          ["Support playbook", "debug/support.html"],
          ["Testing guide", "root/TESTING.html"],
          ["Changelog", "root/CHANGELOG.html"],
        ],
      },
    ],
    allDocs: "All documentation",
  },
  "pt-BR": {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    skip: "Pular para o conteúdo",
    docs: "Docs",
    menu: "Menu",
    search: "Buscar na documentação",
    searchPlaceholder: "Buscar guias, comandos, placas…",
    searchEmpty: "Nenhuma página encontrada",
    searchHint: "Digite pelo menos duas letras",
    theme: "Alternar tema claro e escuro",
    onThisPage: "Nesta página",
    edit: "Editar esta página no GitHub",
    download: "Baixar",
    language: "English",
    languageLabel: "Read in English",
    home: "Início da documentação",
    footerLine: "Ioruba transforma um Arduino e três knobs em um instrumento de áudio para a mesa.",
    source: "Código",
    releases: "Releases",
    sponsor: "Apoiar",
    license: "Licença MIT",
    copy: "Copiar",
    copied: "Copiado",
    notFoundTitle: "Sinal perdido",
    notFoundBody: "Nenhuma página responde neste canal. Ela pode ter mudado de lugar quando a documentação foi reorganizada.",
    notFoundHome: "Voltar ao início da documentação",
    hero: {
      eyebrow: "Hardware aberto + app desktop",
      title: "O áudio do seu desktop em knobs de verdade.",
      lead: "O Ioruba transforma um Arduino Nano e três potenciômetros em um mixer físico para volume geral, aplicativos e microfone. Firmware, app desktop em Tauri e backends de áudio nativos, documentados de ponta a ponta.",
      primary: "Baixar o app",
      secondary: "Início rápido",
      tertiary: "Montar o controlador",
      status: "Link estabelecido",
      platforms: "Linux · Windows · macOS",
    },
    channels: [
      {
        id: "CH 1",
        name: "Montar",
        blurb: "Ligue três potenciômetros, grave o firmware e veja os primeiros frames.",
        links: [
          ["Setup de hardware", "translations/pt-br/guides/hardware-setup.html"],
          ["Setup do Arduino Nano", "translations/pt-br/root/NANO_SETUP.html"],
          ["Início rápido", "translations/pt-br/root/QUICKSTART.html"],
        ],
      },
      {
        id: "CH 2",
        name: "Configurar",
        blurb: "Associe cada knob ao volume geral, a um aplicativo ou a um microfone.",
        links: [
          ["Exemplos de perfil", "translations/pt-br/guides/profile-examples.html"],
          ["Contrato do backend de áudio", "translations/pt-br/guides/audio-backend-contract.html"],
          ["Visão geral do projeto", "translations/pt-br/root/README.html"],
        ],
      },
      {
        id: "CH 3",
        name: "Diagnosticar",
        blurb: "Leia o link serial, o backend de áudio e o log de watch quando algo fica mudo.",
        links: [
          ["Playbook de suporte", "translations/pt-br/debug/support.html"],
          ["Guia de testes", "translations/pt-br/root/TESTING.html"],
          ["Changelog", "translations/pt-br/root/CHANGELOG.html"],
        ],
      },
    ],
    allDocs: "Toda a documentação",
  },
};

/** URL of `target` (a site-relative output path) as seen from the page at `from`. */
export function rel(from, target) {
  const fromDir = path.posix.dirname(from);
  const [file, hash = ""] = target.split("#");
  let url = path.posix.relative(fromDir, file) || path.posix.basename(file);
  if (file.endsWith("/") && !url.endsWith("/")) url += "/";
  return hash ? `${url}#${hash}` : url;
}

const icon = {
  search:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  theme:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" class="fill"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.6.6-3.2-1.2-3.2-1.2-.4-1.1-1-1.4-1-1.4-.9-.6 0-.6 0-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.6 1 2.6 0 3.7-2.2 4.5-4.3 4.7.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
};

/** Inline brand mark (same geometry as docs/assets/brand/ioruba-mark-*.svg). */
export function brandMark(className = "brand-mark") {
  return `<svg class="${className}" viewBox="3.5 3.5 57 57" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-width="5"><path class="mark-track" d="M13.62 50.38A26 26 0 1 1 50.38 50.38"/><path class="mark-level" d="M13.62 50.38A26 26 0 1 1 52.49 15.99"/></g><circle class="mark-knob" cx="32" cy="32" r="17.5"/><path class="mark-pointer" d="M35.55 29.23L41.85 24.30" stroke-width="4.5" stroke-linecap="round"/></svg>`;
}

function knobGlyph(level) {
  // level 0..1 sweeps the 270° scale used by the brand mark
  const angle = 135 + 270 * level;
  const rad = (angle * Math.PI) / 180;
  const p = (r) => [32 + r * Math.cos(rad), 32 + r * Math.sin(rad)].map((n) => n.toFixed(2));
  const [ex, ey] = p(26);
  const large = 270 * level > 180 ? 1 : 0;
  const [ax, ay] = p(4.5);
  const [bx, by] = p(12.5);
  return `<svg class="channel-knob" viewBox="3.5 3.5 57 57" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-width="5"><path class="mark-track" d="M13.62 50.38A26 26 0 1 1 50.38 50.38"/><path class="mark-level" d="M13.62 50.38A26 26 0 ${large} 1 ${ex} ${ey}"/></g><circle class="mark-knob" cx="32" cy="32" r="17.5"/><path class="mark-pointer" d="M${ax} ${ay}L${bx} ${by}" stroke-width="4.5" stroke-linecap="round"/></svg>`;
}

function navHtml(page, nav) {
  return nav
    .map(
      (group) => `<section class="nav-group">
  <h2>${escapeHtml(group.section)}</h2>
  <ul>${group.items
    .map((item) => {
      const current = item.url === page.url;
      return `<li><a href="${escapeHtml(rel(page.url, item.url))}"${current ? ' aria-current="page"' : ""}>${escapeHtml(item.title)}</a></li>`;
    })
    .join("")}</ul>
</section>`,
    )
    .join("\n");
}

function tocHtml(page, t) {
  const items = page.headings.filter((h) => h.depth === 2 || h.depth === 3);
  if (items.length < 2) return "";
  return `<aside class="toc" aria-label="${escapeHtml(t.onThisPage)}">
  <p class="toc-title">${escapeHtml(t.onThisPage)}</p>
  <ol>${items
    .map((h) => `<li class="toc-d${h.depth}"><a href="#${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>`)
    .join("")}</ol>
</aside>`;
}

function heroHtml(page, t, site) {
  const h = t.hero;
  const quick = page.lang === "pt-BR" ? "translations/pt-br/root/QUICKSTART.html" : "root/QUICKSTART.html";
  const hardware = page.lang === "pt-BR" ? "translations/pt-br/guides/hardware-setup.html" : "guides/hardware-setup.html";
  const art = rel(page.url, "assets/brand/hero-device.webp");
  const artPng = rel(page.url, "assets/brand/hero-device.jpg");
  return `<section class="hero">
  <div class="hero-copy">
    <p class="status-pill"><span class="led" aria-hidden="true"></span>${escapeHtml(h.status)}</p>
    <p class="eyebrow">${escapeHtml(h.eyebrow)}</p>
    <h1 class="hero-title">${escapeHtml(h.title)}</h1>
    <p class="hero-lead">${escapeHtml(h.lead)}</p>
    <div class="hero-actions">
      <a class="button button-primary" href="${RELEASES_URL}">${icon.download}${escapeHtml(h.primary)}</a>
      <a class="button button-ghost" href="${escapeHtml(rel(page.url, quick))}">${escapeHtml(h.secondary)}${icon.arrow}</a>
      <a class="button button-link" href="${escapeHtml(rel(page.url, hardware))}">${escapeHtml(h.tertiary)}${icon.arrow}</a>
    </div>
    <dl class="hero-meta">
      <div><dt>Firmware</dt><dd>${escapeHtml(site.firmwareVersion)}</dd></div>
      <div><dt>App</dt><dd>v${escapeHtml(site.version)}</dd></div>
      <div><dt>${page.lang === "pt-BR" ? "Plataformas" : "Platforms"}</dt><dd>${escapeHtml(h.platforms)}</dd></div>
    </dl>
  </div>
  <figure class="hero-art">
    <picture>
      <source srcset="${escapeHtml(art)}" type="image/webp" />
      <img src="${escapeHtml(artPng)}" alt="" width="1536" height="1024" fetchpriority="high" />
    </picture>
    <figcaption class="frame-readout" aria-hidden="true"><span>HELLO board=Ioruba Nano; protocol=2; knobs=3</span><span class="frames">512|768|1023</span></figcaption>
  </figure>
</section>
<section class="channels" aria-label="${page.lang === "pt-BR" ? "Caminhos" : "Paths"}">
  ${t.channels
    .map(
      (ch, index) => `<article class="channel">
    ${knobGlyph([0.82, 0.55, 0.3][index])}
    <div class="channel-body">
      <p class="channel-id">${escapeHtml(ch.id)}</p>
      <h2>${escapeHtml(ch.name)}</h2>
      <p>${escapeHtml(ch.blurb)}</p>
      <ul>${ch.links.map(([label, url]) => `<li><a href="${escapeHtml(rel(page.url, url))}">${escapeHtml(label)}${icon.arrow}</a></li>`).join("")}</ul>
    </div>
  </article>`,
    )
    .join("\n  ")}
</section>
<h2 class="section-rule">${escapeHtml(t.allDocs)}</h2>`;
}

/** Full HTML document for one page. */
export function renderPage(page, site) {
  const t = strings[page.lang] ?? strings.en;
  const nav = site.navigation[page.lang] ?? site.navigation.en;
  const r = (target) => escapeHtml(rel(page.url, target));
  const canonical = `${site.url}/${page.url === "index.html" ? "" : page.url}`;
  const title = page.kind === "home" && page.lang === "en" ? `Ioruba — ${t.hero.title}` : `${page.title} · Ioruba`;
  const description = page.description || site.description;
  const counterpart = page.counterpart ? r(page.counterpart) : null;
  const alternates = [];
  if (page.counterpart) {
    const enUrl = page.lang === "en" ? page.url : page.counterpart;
    const ptUrl = page.lang === "en" ? page.counterpart : page.url;
    const abs = (u) => `${site.url}/${u === "index.html" ? "" : u}`;
    alternates.push(`<link rel="alternate" hreflang="en" href="${escapeHtml(abs(enUrl))}" />`);
    alternates.push(`<link rel="alternate" hreflang="pt-BR" href="${escapeHtml(abs(ptUrl))}" />`);
  }
  const editUrl = page.source ? `${REPO_URL}/blob/main/${page.source}` : null;
  const isHome = page.kind === "home";
  const jsonLd = isHome
    ? `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Ioruba",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Linux, Windows, macOS",
        softwareVersion: site.version,
        description: site.description,
        url: site.url,
        downloadUrl: RELEASES_URL,
        license: "https://opensource.org/licenses/MIT",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      })}</script>`
    : "";

  return `<!doctype html>
<html lang="${t.htmlLang}" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${escapeHtml(canonical)}" />
${alternates.join("\n")}
<meta name="theme-color" content="#0f1416" media="(prefers-color-scheme: dark)" />
<meta name="theme-color" content="#f3eee6" media="(prefers-color-scheme: light)" />
<meta property="og:type" content="${isHome ? "website" : "article"}" />
<meta property="og:site_name" content="Ioruba" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:url" content="${escapeHtml(canonical)}" />
<meta property="og:image" content="${site.url}/assets/brand/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Ioruba — ${escapeHtml(t.hero.title)}" />
<meta property="og:locale" content="${t.ogLocale}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="${r("favicon.ico")}" sizes="32x32" />
<link rel="icon" href="${r("assets/brand/ioruba-app-icon.svg")}" type="image/svg+xml" />
<link rel="apple-touch-icon" href="${r("assets/brand/apple-touch-icon.png")}" />
<link rel="manifest" href="${r("site.webmanifest")}" />
<link rel="preload" href="${r("assets/fonts/space-grotesk-700.woff2")}" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="${r("assets/fonts/instrument-sans-400.woff2")}" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="${r("assets/site.css")}?v=${site.assetVersion}" />
<script>try{var t=localStorage.getItem("ioruba-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){}</script>
<script src="${r("assets/site.js")}?v=${site.assetVersion}" defer></script>
${jsonLd}
</head>
<body class="${isHome ? "page-home" : page.kind === "404" ? "page-404" : "page-doc"}" data-root="${escapeHtml(rel(page.url, "index.html").replace(/index\.html$/, "") || "./")}" data-lang="${page.lang}" data-copy="${escapeHtml(t.copy)}" data-copied="${escapeHtml(t.copied)}" data-search-empty="${escapeHtml(t.searchEmpty)}" data-search-hint="${escapeHtml(t.searchHint)}">
<a class="skip-link" href="#content">${escapeHtml(t.skip)}</a>
<header class="topbar">
  <div class="topbar-inner">
    <button class="icon-button nav-toggle" type="button" aria-controls="sidebar" aria-expanded="false" aria-label="${escapeHtml(t.menu)}">${icon.menu}</button>
    <a class="brand" href="${r(page.lang === "pt-BR" ? "translations/pt-br/README.html" : "index.html")}" aria-label="${escapeHtml(t.home)}">${brandMark()}<span class="brand-word">ioruba</span><span class="brand-docs">${escapeHtml(t.docs)}</span></a>
    <button class="search-trigger" type="button" aria-haspopup="dialog">${icon.search}<span>${escapeHtml(t.search)}</span><kbd>/</kbd></button>
    <nav class="topbar-links" aria-label="Ioruba">
      ${counterpart ? `<a class="lang-switch" href="${counterpart}" hreflang="${page.lang === "en" ? "pt-BR" : "en"}" title="${escapeHtml(t.languageLabel)}">${page.lang === "en" ? "PT" : "EN"}</a>` : ""}
      <button class="icon-button theme-toggle" type="button" aria-label="${escapeHtml(t.theme)}">${icon.theme}</button>
      <a class="icon-button" href="${REPO_URL}" aria-label="GitHub">${icon.github}</a>
      <a class="button button-primary button-small" href="${RELEASES_URL}">${escapeHtml(t.download)}</a>
    </nav>
  </div>
</header>
<div class="layout${isHome || page.kind === "404" ? " layout-wide" : ""}">
  <nav class="sidebar" id="sidebar" aria-label="${escapeHtml(t.docs)}">
${navHtml(page, nav)}
  </nav>
  <main id="content" class="content">
${isHome ? heroHtml(page, t, site) : ""}
    <article class="prose">
${page.html}
    </article>
${editUrl && !isHome ? `    <p class="page-meta"><a href="${escapeHtml(editUrl)}">${escapeHtml(t.edit)}</a></p>` : ""}
  </main>
${isHome || page.kind === "404" ? "" : tocHtml(page, t)}
</div>
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">${brandMark()}<p>${escapeHtml(t.footerLine)}</p></div>
    <nav aria-label="Footer">
      <a href="${REPO_URL}">${escapeHtml(t.source)}</a>
      <a href="${REPO_URL}/releases">${escapeHtml(t.releases)}</a>
      <a href="${r(page.lang === "pt-BR" ? "translations/pt-br/root/FUNDING.html" : "root/FUNDING.html")}">${escapeHtml(t.sponsor)}</a>
      <a href="${r("guides/brand.html")}">Brand</a>
      <span>${escapeHtml(t.license)} · v${escapeHtml(site.version)}</span>
    </nav>
  </div>
</footer>
<dialog class="search-dialog" aria-label="${escapeHtml(t.search)}">
  <form method="dialog" class="search-form" role="search">
    ${icon.search}
    <input type="search" name="q" placeholder="${escapeHtml(t.searchPlaceholder)}" autocomplete="off" spellcheck="false" aria-label="${escapeHtml(t.search)}" />
    <kbd>Esc</kbd>
  </form>
  <ol class="search-results" role="listbox"></ol>
</dialog>
</body>
</html>
`;
}

export function notFoundHtml(t) {
  return `<h1 id="signal-lost">${escapeHtml(t.notFoundTitle)}</h1>
<p class="readout"><span>ERR</span> 404 · ----|----|----</p>
<p>${escapeHtml(t.notFoundBody)}</p>
<p><a class="button button-primary" href="/">${escapeHtml(t.notFoundHome)}</a></p>`;
}
