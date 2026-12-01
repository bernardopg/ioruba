// Markdown -> HTML for the documentation site: GitHub-compatible heading ids,
// build-time syntax highlighting, wrapped tables and anchored headings.
import { Marked } from "marked";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import cpp from "highlight.js/lib/languages/cpp";
import diff from "highlight.js/lib/languages/diff";
import ini from "highlight.js/lib/languages/ini";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import plaintext from "highlight.js/lib/languages/plaintext";
import powershell from "highlight.js/lib/languages/powershell";
import rust from "highlight.js/lib/languages/rust";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";

const languages = {
  bash,
  cpp,
  diff,
  ini,
  javascript,
  json,
  plaintext,
  powershell,
  rust,
  typescript,
  xml,
  yaml,
};
for (const [name, definition] of Object.entries(languages)) {
  hljs.registerLanguage(name, definition);
}
const aliases = {
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  console: "bash",
  ino: "cpp",
  arduino: "cpp",
  c: "cpp",
  "c++": "cpp",
  toml: "ini",
  conf: "ini",
  js: "javascript",
  mjs: "javascript",
  ts: "typescript",
  tsx: "typescript",
  rs: "rust",
  yml: "yaml",
  html: "xml",
  svg: "xml",
  ps1: "powershell",
  pwsh: "powershell",
  text: "plaintext",
  txt: "plaintext",
  jsonc: "json",
};

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * GitHub-compatible heading slug, so links such as `README.md#install` keep
 * working. Takes plain text (see plainText); only letters, marks, digits,
 * connector punctuation, hyphens and spaces survive.
 */
export function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "")
    .replace(/ /g, "-");
}

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&#39;": "'", "&lt;": "", "&gt;": "" };

/**
 * Plain text of rendered inline HTML, for titles, descriptions, slugs and the
 * search index. Every caller escapes the result again before writing HTML.
 * Angle brackets are dropped instead of decoded, so the text can never carry
 * markup, and entities are decoded in a single pass (no double decoding).
 */
export function plainText(html) {
  // Strip tags until nothing changes, so nested input such as
  // "<scr<script>ipt>" cannot reassemble a tag.
  let text = String(html);
  let previous;
  do {
    previous = text;
    text = text.replace(/<[^<>]*>/g, "");
  } while (text !== previous);
  return text
    .replace(/[<>]/g, "")
    .replace(/&(?:amp|quot|#39|lt|gt);/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
}

export function highlight(code, lang) {
  const name = String(lang || "").toLowerCase();
  const language = aliases[name] || name;
  if (language && hljs.getLanguage(language)) {
    return { html: hljs.highlight(code, { language, ignoreIllegals: true }).value, language };
  }
  return { html: escapeHtml(code), language: name || "text" };
}

/**
 * Renders one Markdown document.
 * @returns {{ html: string, title: string | null, headings: {depth:number,id:string,text:string}[], description: string }}
 */
export function renderMarkdown(source) {
  const headings = [];
  const used = new Map();
  let title = null;
  let description = "";

  const uniqueId = (text) => {
    const base = slugify(text) || "section";
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  const marked = new Marked({ gfm: true });
  marked.use({
    // GitHub alerts: "> [!NOTE]" and friends become titled callouts.
    walkTokens(token) {
      if (token.type !== "blockquote") return;
      const first = token.tokens?.[0];
      const match = first?.type === "paragraph" && /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/.exec(first.raw);
      if (!match) return;
      token.alert = match[1].toLowerCase();
      const text = first.tokens?.[0];
      if (text?.type === "text") {
        text.text = text.text.replace(/^\[!\w+\][ \t]*\n?/, "");
        text.raw = text.raw.replace(/^\[!\w+\][ \t]*\n?/, "");
        if (text.tokens) text.tokens = text.tokens.filter((t, i) => !(i === 0 && /^\[!\w+\]\s*$/.test(t.raw)));
      }
    },
  });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = plainText(html);
        const id = uniqueId(text);
        if (depth === 1 && title === null) title = text;
        if (depth === 2 || depth === 3) headings.push({ depth, id, text });
        if (depth === 1) return `<h1 id="${id}">${html}</h1>\n`;
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${html}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const info = String(lang || "").trim().split(/\s+/)[0];
        const { html, language } = highlight(text, info);
        return `<div class="code-block" data-lang="${escapeHtml(language)}"><pre><code class="hljs language-${escapeHtml(language)}">${html}</code></pre></div>\n`;
      },
      table(token) {
        const header = token.header
          .map((cell) => `<th${cell.align ? ` style="text-align:${cell.align}"` : ""}>${this.parser.parseInline(cell.tokens)}</th>`)
          .join("");
        const rows = token.rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell) => `<td${cell.align ? ` style="text-align:${cell.align}"` : ""}>${this.parser.parseInline(cell.tokens)}</td>`)
                .join("")}</tr>`,
          )
          .join("\n");
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      blockquote(token) {
        const body = this.parser.parse(token.tokens);
        if (!token.alert) return `<blockquote>\n${body}</blockquote>\n`;
        const label = token.alert.charAt(0).toUpperCase() + token.alert.slice(1);
        return `<blockquote class="alert alert-${token.alert}">\n<p class="alert-title">${label}</p>\n${body}</blockquote>\n`;
      },
      paragraph({ tokens }) {
        const html = this.parser.parseInline(tokens);
        if (!description) {
          const text = plainText(html);
          if (text.length > 40 && !/^[\[!]/.test(text)) description = text;
        }
        return `<p>${html}</p>\n`;
      },
    },
  });

  const html = marked.parse(source);
  if (description.length > 180) {
    description = `${description.slice(0, 177).replace(/\s+\S*$/, "")}…`;
  }
  return { html, title, headings, description };
}
