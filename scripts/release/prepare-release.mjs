#!/usr/bin/env node
// Prepares a release commit for the release train (.github/workflows/auto-release.yml):
// bumps every version source and writes the CHANGELOG entries in English and
// in the PT-BR mirror. It never commits, tags or pushes; the workflow does.
//
// Usage:
//   node scripts/release/prepare-release.mjs --commits <file> --last-tag vX.Y.Z \
//     [--bump auto|patch|minor] [--date YYYY-MM-DD] [--root <dir>]
//
// <file> holds `git log --format='%H%x1f%an%x1f%B%x1e' <last-tag>..HEAD`.
// Prints {"previous","version","bump"} as JSON on stdout.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const REPO_URL = "https://github.com/bernardopg/ioruba";

const SECTION_TITLES = {
  en: { added: "Added", changed: "Changed", fixed: "Fixed" },
  pt: { added: "Adicionado", changed: "Alterado", fixed: "Corrigido" },
};

const DEPENDENCY_LABELS = {
  en: { npm: "npm packages", rust: "Rust crates", actions: "GitHub Actions", other: "dependencies" },
  pt: { npm: "pacotes npm", rust: "crates Rust", actions: "GitHub Actions", other: "dependências" },
};

const BOT_AUTHORS = new Set(["dependabot[bot]", "github-actions[bot]"]);
const RELEASE_SUBJECT = /^chore\(release\): prepare v\d+\.\d+\.\d+/;

export function parseVersion(value) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(value).trim());
  if (!match) throw new Error(`Invalid version: ${value}`);
  return match.slice(1).map(Number);
}

export function nextVersion(current, bump) {
  const [major, minor, patch] = parseVersion(current);
  if (bump === "minor") return `${major}.${minor + 1}.0`;
  if (bump === "patch") return `${major}.${minor}.${patch + 1}`;
  throw new Error(`Unsupported bump: ${bump} (the release train never makes a major release)`);
}

export function parseCommits(raw) {
  return raw
    .split("\x1e")
    .map((record) => record.replace(/^\n+/, ""))
    .filter((record) => record.trim())
    .map((record) => {
      const [sha, author, ...rest] = record.split("\x1f");
      const message = rest.join("\x1f").trim();
      return { sha: sha.trim(), author: author.trim(), message, subject: message.split("\n")[0] };
    });
}

function cleanVersion(value) {
  return value.replace(/[.,;]+$/, "").replace(/^`|`$/g, "");
}

/** Dependency updates described in Dependabot commit messages, oldest first. */
export function dependencyUpdates(commits) {
  const updates = new Map();
  const record = (name, from, to) => {
    const known = updates.get(name);
    updates.set(name, { name, from: known ? known.from : cleanVersion(from), to: cleanVersion(to) });
  };

  for (const commit of [...commits].reverse()) {
    if (commit.author !== "dependabot[bot]") continue;
    let found = false;
    for (const line of commit.message.split("\n")) {
      const text = line.trim();
      const match =
        /^Updates `([^`]+)` from (\S+) to (\S+)$/.exec(text) ??
        /^Bumps \[([^\]]+)\]\([^)]*\) from (\S+) to (\S+)$/.exec(text) ??
        /^Bumps `?([^\s`]+)`? from (\S+) to (\S+)$/.exec(text);
      if (match) {
        record(match[1], match[2], match[3]);
        found = true;
      }
    }
    if (!found) {
      const title = /bump (\S+) from (\S+) to (\S+)/.exec(commit.subject);
      if (title) record(title[1], title[2], title[3]);
    }
  }
  return [...updates.values()];
}

/** Conventional feat/fix commits written by people since the last release. */
export function humanChanges(commits) {
  const changes = [];
  for (const commit of [...commits].reverse()) {
    if (BOT_AUTHORS.has(commit.author) || RELEASE_SUBJECT.test(commit.subject)) continue;
    const match = /^(feat|fix)(\([^)]*\))?!?: (.+)$/.exec(commit.subject);
    if (!match) continue;
    const text = match[3].charAt(0).toUpperCase() + match[3].slice(1);
    changes.push({ kind: match[1] === "feat" ? "added" : "fixed", text: text.endsWith(".") ? text : `${text}.` });
  }
  return changes;
}

export function dependencyNames(root) {
  const read = (file) => {
    try {
      return readFileSync(path.join(root, file), "utf8");
    } catch {
      return "";
    }
  };
  const rust = new Set([...read("apps/desktop/src-tauri/Cargo.lock").matchAll(/^name = "([^"]+)"$/gm)].map((m) => m[1]));
  const npm = new Set();
  const lock = read("package-lock.json");
  if (lock) {
    for (const key of Object.keys(JSON.parse(lock).packages ?? {})) {
      const index = key.lastIndexOf("node_modules/");
      if (index !== -1) npm.add(key.slice(index + "node_modules/".length));
    }
  }
  return { rust, npm };
}

export function classifyDependency(name, names) {
  if (names.npm.has(name)) return "npm";
  if (names.rust.has(name)) return "rust";
  if (/^[\w.-]+\/[\w.-]+(\/.*)?$/.test(name) && !name.startsWith("@")) return "actions";
  return "other";
}

function dependencyBullets(updates, names, lang) {
  const groups = new Map();
  for (const update of updates) {
    const kind = classifyDependency(update.name, names);
    if (!groups.has(kind)) groups.set(kind, []);
    groups.get(kind).push(update);
  }
  const order = ["npm", "rust", "actions", "other"];
  return order
    .filter((kind) => groups.has(kind))
    .map((kind) => {
      const list = groups
        .get(kind)
        .map((u) => (lang === "pt" ? `\`${u.name}\` de ${u.from} para ${u.to}` : `\`${u.name}\` from ${u.from} to ${u.to}`))
        .join(", ");
      const label = DEPENDENCY_LABELS[lang][kind];
      const verb = lang === "pt" ? (kind === "actions" ? "Atualizadas" : "Atualizados") : "Updated";
      return `${verb} ${label}: ${list}.`;
    });
}

/** Splits a changelog at its "## [Unreleased]" heading. */
function splitUnreleased(changelog) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((line) => /^## \[Unreleased\]\s*$/.test(line));
  if (start === -1) throw new Error('CHANGELOG has no "## [Unreleased]" heading');
  let end = lines.findIndex((line, index) => index > start && /^## \[/.test(line));
  if (end === -1) end = lines.length;
  return { lines, start, end, body: lines.slice(start + 1, end).join("\n").trim() };
}

export function unreleasedBody(changelog) {
  return splitUnreleased(changelog).body;
}

/** Parses "### Title" sections and their bullet blocks. */
function parseSections(body) {
  const sections = [];
  let current = null;
  for (const line of body.split("\n")) {
    const heading = /^### (.+)$/.exec(line);
    if (heading) {
      current = { title: heading[1].trim(), lines: [] };
      sections.push(current);
    } else if (current) {
      current.lines.push(line);
    } else if (line.trim()) {
      current = { title: null, lines: [line] };
      sections.push(current);
    }
  }
  for (const section of sections) {
    while (section.lines.length && !section.lines.at(-1).trim()) section.lines.pop();
    while (section.lines.length && !section.lines[0].trim()) section.lines.shift();
  }
  return sections;
}

export function renderReleaseBody({ unreleased, human, updates, names, lang }) {
  const titles = SECTION_TITLES[lang];
  const sections = parseSections(unreleased);
  const sectionFor = (key) => {
    let section = sections.find((candidate) => candidate.title === titles[key]);
    if (!section) {
      section = { title: titles[key], lines: [] };
      sections.push(section);
    }
    return section;
  };

  // Human-written Unreleased notes win; commit subjects only fill an empty
  // Unreleased section (and only the English one, the source text).
  if (!unreleased.trim() && lang === "en") {
    for (const change of human) sectionFor(change.kind).lines.push(`- ${change.text}`);
  }
  const bullets = dependencyBullets(updates, names, lang);
  if (bullets.length) sectionFor("changed").lines.push(...bullets.map((bullet) => `- ${bullet}`));

  return sections
    .filter((section) => section.lines.some((line) => line.trim()))
    .map((section) => (section.title ? `### ${section.title}\n\n${section.lines.join("\n")}` : section.lines.join("\n")))
    .join("\n\n");
}

export function insertRelease(changelog, { version, previous, date, body }) {
  const { lines, start, end } = splitUnreleased(changelog);
  if (lines.some((line) => line.startsWith(`## [${version}]`))) {
    throw new Error(`CHANGELOG already has a section for ${version}`);
  }
  const heading = `## [${version}](${REPO_URL}/compare/v${previous}...v${version}) (${date})`;
  const release = [lines[start], "", heading, "", ...(body ? [body, ""] : [])];
  const output = [...lines.slice(0, start), ...release, ...lines.slice(end)].join("\n");
  return output.replace(
    /^\[Unreleased\]: .*$/m,
    `[Unreleased]: ${REPO_URL}/compare/v${version}...HEAD`,
  );
}

export function resolveBump(requested, unreleased, human) {
  if (requested === "patch" || requested === "minor") return requested;
  if (requested !== "auto") throw new Error(`Unsupported bump: ${requested}`);
  const hasAdded = /^### Added\s*$/m.test(unreleased) || human.some((change) => change.kind === "added");
  return hasAdded ? "minor" : "patch";
}

function replaceJsonVersion(text, version, file) {
  const updated = text.replace(/^(\s*"version":\s*")[^"]+(")/m, `$1${version}$2`);
  if (updated === text) throw new Error(`No version field in ${file}`);
  return updated;
}

export function bumpPackageLock(text, version) {
  const lock = JSON.parse(text);
  lock.version = version;
  lock.packages[""].version = version;
  lock.packages["apps/desktop"].version = version;
  return `${JSON.stringify(lock, null, 2)}\n`;
}

export function bumpCargoToml(text, version) {
  const updated = text.replace(/(\[package\][^[]*?\nversion = ")[^"]+(")/, `$1${version}$2`);
  if (updated === text) throw new Error("No [package] version in Cargo.toml");
  return updated;
}

export function bumpCargoLock(text, version) {
  const updated = text.replace(/(name = "ioruba-desktop"\nversion = ")[^"]+(")/, `$1${version}$2`);
  if (updated === text) throw new Error("No ioruba-desktop package in Cargo.lock");
  return updated;
}

export function prepareRelease({ root, rawCommits, lastTag, bump = "auto", date }) {
  const file = (name) => path.join(root, name);
  const read = (name) => readFileSync(file(name), "utf8");
  const previous = JSON.parse(read("package.json")).version;
  if (`v${previous}` !== lastTag) {
    throw new Error(
      `package.json declares ${previous} but the last tag is ${lastTag}; finish that release by hand first`,
    );
  }

  const commits = parseCommits(rawCommits);
  const updates = dependencyUpdates(commits);
  const human = humanChanges(commits);
  const changelogEn = read("CHANGELOG.md");
  const changelogPt = read("docs/translations/pt-br/root/CHANGELOG.md");
  const resolved = resolveBump(bump, unreleasedBody(changelogEn), human);
  const version = nextVersion(previous, resolved);
  const names = dependencyNames(root);

  const bodyEn = renderReleaseBody({ unreleased: unreleasedBody(changelogEn), human, updates, names, lang: "en" });
  const bodyPt = renderReleaseBody({ unreleased: unreleasedBody(changelogPt), human, updates, names, lang: "pt" });
  if (!bodyEn) throw new Error("Nothing to write in the CHANGELOG: no Unreleased notes and no dependency updates");

  const writes = {
    "CHANGELOG.md": insertRelease(changelogEn, { version, previous, date, body: bodyEn }),
    "docs/translations/pt-br/root/CHANGELOG.md": insertRelease(changelogPt, { version, previous, date, body: bodyPt }),
    "package.json": replaceJsonVersion(read("package.json"), version, "package.json"),
    "apps/desktop/package.json": replaceJsonVersion(read("apps/desktop/package.json"), version, "apps/desktop/package.json"),
    "apps/desktop/src-tauri/tauri.conf.json": replaceJsonVersion(
      read("apps/desktop/src-tauri/tauri.conf.json"),
      version,
      "tauri.conf.json",
    ),
    "package-lock.json": bumpPackageLock(read("package-lock.json"), version),
    "apps/desktop/src-tauri/Cargo.toml": bumpCargoToml(read("apps/desktop/src-tauri/Cargo.toml"), version),
    "apps/desktop/src-tauri/Cargo.lock": bumpCargoLock(read("apps/desktop/src-tauri/Cargo.lock"), version),
  };
  for (const [name, content] of Object.entries(writes)) writeFileSync(file(name), content);
  return { previous, version, bump: resolved };
}

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index];
    if (!key?.startsWith("--") || argv[index + 1] === undefined) throw new Error(`Bad argument: ${key}`);
    args[key.slice(2)] = argv[index + 1];
  }
  return args;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  if (!args.commits || !args["last-tag"]) {
    console.error("Usage: prepare-release.mjs --commits <file> --last-tag vX.Y.Z [--bump auto|patch|minor] [--date YYYY-MM-DD]");
    process.exit(2);
  }
  const result = prepareRelease({
    root: path.resolve(args.root ?? process.cwd()),
    rawCommits: readFileSync(args.commits, "utf8"),
    lastTag: args["last-tag"],
    bump: args.bump ?? "auto",
    date: args.date ?? new Date().toISOString().slice(0, 10),
  });
  console.log(JSON.stringify(result));
}
