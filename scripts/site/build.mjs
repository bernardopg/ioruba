// Builds the documentation site published at https://ioruba.bebitterbebetter.com.br.
//
// Sources: docs/**, the root guides listed in ROOT_DOCS and docs-site/ (static
// assets, navigation). Output: _site/ (override with SITE_OUT). The repository
// Markdown stays canonical; this script only renders it.
//
// The build fails when a page links to a file that the site does not contain,
// so a renamed guide cannot ship a broken link.
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml, plainText, renderMarkdown } from "./markdown.mjs";
import { notFoundHtml, rel, renderPage, strings } from "./layout.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, "../..");
export const ROOT_DOCS = [
  "README.md",
  "QUICKSTART.md",
  "NANO_SETUP.md",
  "TESTING.md",
  "CONTRIBUTING.md",
  "CHANGELOG.md",
  "TODO.md",
  "FUNDING.md",
];
const GITHUB_BLOB = "https://github.com/bernardopg/ioruba/blob/main";
const FONTS = [
  ["@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2", "space-grotesk-500.woff2"],
  ["@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2", "space-grotesk-700.woff2"],
  ["@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2", "instrument-sans-400.woff2"],
  ["@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2", "instrument-sans-600.woff2"],
  ["@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", "jetbrains-mono-400.woff2"],
  ["@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", "jetbrains-mono-500.woff2"],
];
// Old URLs that must keep answering: path -> target page.
const REDIRECTS = { "guides/getting-started.html": "root/QUICKSTART.html" };

const toPosix = (value) => value.split(path.sep).join("/");
const isExternal = (href) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href);

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function write(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, data);
}

function stripFrontMatter(content) {
  if (!content.startsWith("---\n")) return content;
  const end = content.indexOf("\n---\n", 4);
  return end === -1 ? content : content.slice(end + 5);
}

/** Maps every source file of the site to its output path. */
export async function collectSources(root = ROOT) {
  const docsDir = path.join(root, "docs");
  const markdown = new Map();
  const assets = new Map();
  for (const file of await walk(docsDir)) {
    const outRel = toPosix(path.relative(docsDir, file));
    if (file.endsWith(".md")) markdown.set(file, outRel.replace(/\.md$/i, ".html").replace(/^index\.html$/, "index.html"));
    else assets.set(file, outRel);
  }
  for (const file of ROOT_DOCS) markdown.set(path.join(root, file), `root/${file.replace(/\.md$/i, ".html")}`);
  return { markdown, assets };
}

/**
 * Rewrites one href/src found in a page rendered from `sourceAbs` at `pageUrl`.
 * Repository files that are not part of the site point to GitHub.
 */
export function rewriteUrl(href, sourceAbs, pageUrl, sources, root = ROOT) {
  if (!href || href.startsWith("#") || isExternal(href)) return href;
  const [rawPath, hash] = href.split("#");
  const suffix = hash !== undefined ? `#${hash}` : "";
  let decoded;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    decoded = rawPath;
  }
  const resolved = decoded.startsWith("/")
    ? path.resolve(root, `.${decoded}`)
    : path.resolve(path.dirname(sourceAbs), decoded);
  const target = sources.markdown.get(resolved) ?? sources.assets.get(resolved);
  if (target) return `${rel(pageUrl, target)}${suffix}`;
  if (resolved.startsWith(root + path.sep)) {
    return `${GITHUB_BLOB}/${toPosix(path.relative(root, resolved))}${suffix}`;
  }
  return href;
}

function rewriteHtml(html, sourceAbs, pageUrl, sources, root) {
  return html.replace(/\b(href|src)="([^"]*)"/g, (_m, attr, value) => {
    const decoded = value.replace(/&amp;/g, "&");
    const next = rewriteUrl(decoded, sourceAbs, pageUrl, sources, root);
    return `${attr}="${escapeHtml(next)}"`;
  });
}

function counterpartOf(url) {
  if (url === "index.html") return "translations/pt-br/README.html";
  if (url === "translations/pt-br/README.html") return "index.html";
  if (url.startsWith("translations/pt-br/")) return url.slice("translations/pt-br/".length);
  return `translations/pt-br/${url}`;
}

function shortHash(data) {
  return createHash("sha256").update(data).digest("hex").slice(0, 10);
}

/** Every href/src in the built HTML that points inside the site must exist. */
export async function checkLinks(outDir) {
  const problems = [];
  const files = (await walk(outDir)).filter((f) => f.endsWith(".html"));
  const ids = new Map();
  for (const file of files) {
    const html = await fs.readFile(file, "utf8");
    ids.set(file, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));
  }
  for (const file of files) {
    if (file.endsWith(`${path.sep}404.html`)) continue;
    const html = await fs.readFile(file, "utf8");
    for (const [, value] of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
      const href = value.replace(/&amp;/g, "&");
      if (isExternal(href) || href.startsWith("data:")) continue;
      const [rawPath, hash] = href.split("#");
      const clean = rawPath.split("?")[0];
      const target = clean ? path.resolve(path.dirname(file), decodeURIComponent(clean)) : file;
      let exists = true;
      try {
        await fs.access(target);
      } catch {
        exists = false;
      }
      const from = toPosix(path.relative(outDir, file));
      if (!exists) {
        problems.push(`${from}: missing ${href}`);
      } else if (hash && target.endsWith(".html") && ids.has(target) && !ids.get(target).has(decodeURIComponent(hash))) {
        problems.push(`${from}: missing anchor ${href}`);
      }
    }
  }
  return problems;
}

export async function build({ root = ROOT, outDir = process.env.SITE_OUT || path.join(root, "_site"), siteUrl } = {}) {
  const url = (siteUrl ?? process.env.SITE_URL ?? "https://ioruba.bebitterbebetter.com.br").replace(/\/+$/, "");
  const themeDir = path.join(root, "docs-site");
  const pkg = JSON.parse(await fs.readFile(path.join(root, "package.json"), "utf8"));
  const firmware = await fs.readFile(path.join(root, "firmware/arduino/ioruba-controller/ioruba-controller.ino"), "utf8").catch(() => "");
  const firmwareVersion = firmware.match(/FIRMWARE_VERSION(?:\[\])?\s*=\s*"([^"]+)"/)?.[1] ?? "—";
  const navigation = JSON.parse(await fs.readFile(path.join(themeDir, "navigation.json"), "utf8"));

  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });

  // Static theme files (public/ lands at the site root) and docs assets.
  const sources = await collectSources(root);
  for (const [file, outRel] of sources.assets) await write(path.join(outDir, outRel), await fs.readFile(file));
  for (const file of await walk(path.join(themeDir, "public"))) {
    await write(path.join(outDir, toPosix(path.relative(path.join(themeDir, "public"), file))), await fs.readFile(file));
  }
  for (const [from, to] of FONTS) {
    await write(path.join(outDir, "assets/fonts", to), await fs.readFile(path.join(root, "node_modules", from)));
  }
  const css = await fs.readFile(path.join(outDir, "assets/site.css"));
  const js = await fs.readFile(path.join(outDir, "assets/site.js"));
  const site = {
    url,
    version: pkg.version,
    firmwareVersion,
    navigation,
    description: "Ioruba turns an Arduino and three knobs into a tactile desktop audio mixer. Documentation for the firmware, the desktop app and the hardware.",
    assetVersion: shortHash(Buffer.concat([css, js])),
  };

  const pages = [];
  for (const [sourceAbs, outRel] of sources.markdown) {
    const raw = stripFrontMatter(await fs.readFile(sourceAbs, "utf8")).trimStart();
    const rendered = renderMarkdown(raw);
    const lang = outRel.startsWith("translations/pt-br/") ? "pt-BR" : "en";
    const kind = outRel === "index.html" || outRel === "translations/pt-br/README.html" ? "home" : "doc";
    pages.push({
      url: outRel,
      source: toPosix(path.relative(root, sourceAbs)),
      sourceAbs,
      lang,
      kind,
      title: rendered.title ?? path.basename(outRel, ".html").replace(/[-_]/g, " "),
      description: rendered.description,
      headings: rendered.headings,
      html: rendered.html,
    });
  }
  const urls = new Set(pages.map((p) => p.url));
  for (const page of pages) {
    const other = counterpartOf(page.url);
    page.counterpart = urls.has(other) ? other : null;
    page.html = rewriteHtml(page.html, page.sourceAbs, page.url, sources, root);
    await write(path.join(outDir, page.url), renderPage(page, site));
  }

  // 404: served from any path, so it resolves its URLs against the site root.
  const t = strings.en;
  const notFound = renderPage(
    { url: "404.html", lang: "en", kind: "404", title: t.notFoundTitle, description: t.notFoundBody, headings: [], html: notFoundHtml(t) },
    site,
  ).replace("<head>\n", '<head>\n<base href="/" />\n');
  await write(path.join(outDir, "404.html"), notFound);

  for (const [from, to] of Object.entries(REDIRECTS)) {
    const target = rel(from, to);
    await write(
      path.join(outDir, from),
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${url}/${to}"><meta http-equiv="refresh" content="0; url=${target}"><meta name="robots" content="noindex"></head><body><p>Moved to <a href="${target}">${to}</a>.</p></body></html>\n`,
    );
  }

  // Search index: titles, section headings and a short excerpt per page.
  const index = pages.map((p) => ({
    u: p.url,
    t: p.title,
    l: p.lang,
    h: p.headings.map((h) => [h.id, h.text]),
    x: plainText(p.description).slice(0, 160),
  }));
  await write(path.join(outDir, "search-index.json"), JSON.stringify(index));

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = pages
    .filter((p) => !p.url.startsWith("maintenance/") && !p.url.startsWith("plans/"))
    .map((p) => `<url><loc>${url}/${p.url === "index.html" ? "" : p.url}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n");
  await write(
    path.join(outDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
  );
  await write(path.join(outDir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);

  const problems = await checkLinks(outDir);
  return { outDir, pages: pages.length, problems };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await build();
  if (result.problems.length) {
    console.error(`Broken links (${result.problems.length}):\n  ${result.problems.join("\n  ")}`);
    process.exitCode = 1;
  } else {
    console.log(`Site: ${result.pages} pages in ${path.relative(process.cwd(), result.outDir) || "."}`);
  }
}
