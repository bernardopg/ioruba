import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { build, checkLinks, collectSources, ROOT, rewriteUrl } from "./build.mjs";
import { rel } from "./layout.mjs";
import { plainText, renderMarkdown, slugify } from "./markdown.mjs";

test("slugify matches GitHub heading anchors", () => {
  assert.equal(slugify("Install"), "install");
  assert.equal(slugify("1. Choose installation or development"), "1-choose-installation-or-development");
  assert.equal(slugify("Setup do Nano (115200 baud)"), "setup-do-nano-115200-baud");
  assert.equal(slugify("Áudio & `pactl`"), "áudio--pactl");
});

test("plainText never returns markup and decodes entities once", () => {
  assert.equal(plainText("Install <code>pactl</code> &amp; more"), "Install pactl & more");
  assert.equal(plainText("&lt;script&gt;alert(1)&lt;/script&gt;"), "scriptalert(1)/script");
  assert.equal(plainText("<scr<script>ipt>x"), "x");
  assert.equal(plainText("a &amp;lt; b"), "a &lt; b");
  assert.doesNotMatch(plainText("<img src=x onerror=alert(1)//"), /[<>]/);
});

test("renderMarkdown collects title, section headings and a description", () => {
  const page = renderMarkdown("# Title\n\nA first paragraph that is long enough to describe the page.\n\n## Part one\n\n### Detail\n\n## Part one\n");
  assert.equal(page.title, "Title");
  assert.deepEqual(
    page.headings.map((h) => h.id),
    ["part-one", "detail", "part-one-1"],
  );
  assert.match(page.description, /^A first paragraph/);
  assert.match(page.html, /<h2 id="part-one">/);
});

test("code blocks are highlighted at build time and tables are wrapped", () => {
  const { html } = renderMarkdown("```bash\n# check\nnpm run verify \"$X\"\n```\n\n| a | b |\n| - | - |\n| 1 | 2 |\n");
  assert.match(html, /class="code-block" data-lang="bash"/);
  assert.match(html, /hljs-/);
  assert.match(html, /<div class="table-wrap"><table>/);
});

test("GitHub alerts render as titled callouts", () => {
  const { html } = renderMarkdown("> [!NOTE]\n> Bundles carry no platform signature.\n");
  assert.match(html, /<blockquote class="alert alert-note">/);
  assert.match(html, /<p class="alert-title">Note<\/p>/);
  assert.doesNotMatch(html, /\[!NOTE\]/);
});

test("rel builds page-relative URLs", () => {
  assert.equal(rel("index.html", "root/README.html"), "root/README.html");
  assert.equal(rel("root/README.html", "guides/brand.html#mark"), "../guides/brand.html#mark");
  assert.equal(rel("translations/pt-br/root/README.html", "assets/site.css"), "../../../assets/site.css");
});

test("rewriteUrl maps repository links to site pages, assets and GitHub", async () => {
  const sources = await collectSources();
  const readme = path.join(ROOT, "README.md");
  assert.equal(rewriteUrl("QUICKSTART.md#install", readme, "root/README.html", sources), "QUICKSTART.html#install");
  assert.equal(rewriteUrl("docs/guides/brand.md", readme, "root/README.html", sources), "../guides/brand.html");
  assert.equal(rewriteUrl("docs/assets/banner.png", readme, "root/README.html", sources), "../assets/banner.png");
  assert.equal(
    rewriteUrl("apps/desktop/package.json", readme, "root/README.html", sources),
    "https://github.com/bernardopg/ioruba/blob/main/apps/desktop/package.json",
  );
  assert.equal(rewriteUrl("https://example.com/x", readme, "root/README.html", sources), "https://example.com/x");
});

test("the full site builds with no broken internal link", async () => {
  const outDir = await fs.mkdtemp(path.join(os.tmpdir(), "ioruba-site-"));
  try {
    const result = await build({ outDir, siteUrl: "https://docs.example" });
    assert.deepEqual(result.problems, []);
    assert.ok(result.pages > 30);
    for (const file of ["index.html", "404.html", "root/QUICKSTART.html", "guides/brand.html", "translations/pt-br/README.html", "guides/getting-started.html", "search-index.json", "sitemap.xml", "robots.txt", "favicon.ico", "assets/site.css", "assets/brand/og-image.png"]) {
      await fs.access(path.join(outDir, file));
    }
    const home = await fs.readFile(path.join(outDir, "index.html"), "utf8");
    assert.match(home, /<link rel="canonical" href="https:\/\/docs\.example\/" \/>/);
    assert.match(home, /hreflang="pt-BR" href="https:\/\/docs\.example\/translations\/pt-br\/README\.html"/);
    assert.match(home, /og:image" content="https:\/\/docs\.example\/assets\/brand\/og-image\.png"/);
    const notFound = await fs.readFile(path.join(outDir, "404.html"), "utf8");
    assert.match(notFound, /<base href="\/" \/>/);

    await fs.writeFile(path.join(outDir, "broken.html"), '<a href="nowhere.html">x</a><a href="index.html#no-such-anchor">y</a>');
    const problems = await checkLinks(outDir);
    assert.deepEqual(problems.sort(), ["broken.html: missing anchor index.html#no-such-anchor", "broken.html: missing nowhere.html"]);
  } finally {
    await fs.rm(outDir, { recursive: true, force: true });
  }
});
