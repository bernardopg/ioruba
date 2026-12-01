import assert from "node:assert/strict";
import { cpSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  bumpCargoLock,
  bumpCargoToml,
  bumpPackageLock,
  classifyDependency,
  dependencyUpdates,
  humanChanges,
  insertRelease,
  nextVersion,
  parseCommits,
  prepareRelease,
  renderReleaseBody,
  resolveBump,
} from "./prepare-release.mjs";

const repoRoot = path.resolve(import.meta.dirname, "../..");

const groupCommit = `chore(deps): bump the npm-minor-and-patch group with 2 updates (#204)

Bumps the npm-minor-and-patch group with 2 updates in the / directory: [vite](https://vite.dev) and [lucide-react](https://lucide.dev).

Updates \`vite\` from 7.1.0 to 7.1.2
- [Release notes](https://github.com/vitejs/vite/releases)

Updates \`lucide-react\` from 1.77.0 to 1.80.0
- [Release notes](https://github.com/lucide-icons/lucide/releases)

---
updated-dependencies:
- dependency-name: vite
  dependency-version: 7.1.2
  update-type: version-update:semver-patch
...

Signed-off-by: dependabot[bot] <support@github.com>`;

const singleCommit = `chore(deps): bump tauri-build in /apps/desktop/src-tauri (#205)

Bumps [tauri-build](https://github.com/tauri-apps/tauri) from 2.7.5 to 2.7.6.
- [Release notes](https://github.com/tauri-apps/tauri/releases)`;

const actionCommit = `chore(deps): bump actions/checkout from 6.0.0 to 7.0.1 (#202)

Bumps [actions/checkout](https://github.com/actions/checkout) from 6.0.0 to 7.0.1.`;

function log(...commits) {
  return commits.map(([author, message]) => `${"a".repeat(40)}\x1f${author}\x1f${message}\x1e`).join("\n");
}

const names = { npm: new Set(["vite", "lucide-react", "@types/react"]), rust: new Set(["tauri-build"]) };

test("nextVersion bumps patch and minor, never major", () => {
  assert.equal(nextVersion("1.10.5", "patch"), "1.10.6");
  assert.equal(nextVersion("1.10.5", "minor"), "1.11.0");
  assert.throws(() => nextVersion("1.10.5", "major"), /never makes a major/);
});

test("dependencyUpdates reads grouped and single Dependabot messages", () => {
  const commits = parseCommits(log(["dependabot[bot]", groupCommit], ["dependabot[bot]", singleCommit]));
  assert.deepEqual(dependencyUpdates(commits), [
    { name: "tauri-build", from: "2.7.5", to: "2.7.6" },
    { name: "vite", from: "7.1.0", to: "7.1.2" },
    { name: "lucide-react", from: "1.77.0", to: "1.80.0" },
  ]);
});

test("dependencyUpdates keeps the oldest 'from' when a package moves twice", () => {
  const newer = singleCommit.replace("from 2.7.5 to 2.7.6", "from 2.7.6 to 2.7.7");
  const commits = parseCommits(log(["dependabot[bot]", newer], ["dependabot[bot]", singleCommit]));
  assert.deepEqual(dependencyUpdates(commits), [{ name: "tauri-build", from: "2.7.5", to: "2.7.7" }]);
});

test("humanChanges keeps feat/fix from people and skips bots and release commits", () => {
  const commits = parseCommits(
    log(
      ["Bernardo", "feat(ui): show the board name"],
      ["Bernardo", "chore(release): prepare v1.10.5"],
      ["Bernardo", "docs: typo"],
      ["dependabot[bot]", "fix: not a person"],
      ["Bernardo", "fix(serial): reconnect after sleep (#210)"],
    ),
  );
  assert.deepEqual(humanChanges(commits), [
    { kind: "fixed", text: "Reconnect after sleep (#210)." },
    { kind: "added", text: "Show the board name." },
  ]);
});

test("classifyDependency separates npm, Rust and GitHub Actions", () => {
  assert.equal(classifyDependency("vite", names), "npm");
  assert.equal(classifyDependency("@types/react", names), "npm");
  assert.equal(classifyDependency("tauri-build", names), "rust");
  assert.equal(classifyDependency("actions/checkout", names), "actions");
  assert.equal(classifyDependency("github/codeql-action/init", names), "actions");
});

test("resolveBump picks minor only for new features", () => {
  assert.equal(resolveBump("auto", "", []), "patch");
  assert.equal(resolveBump("auto", "### Added\n\n- New thing", []), "minor");
  assert.equal(resolveBump("auto", "", [{ kind: "added", text: "x" }]), "minor");
  assert.equal(resolveBump("patch", "### Added", []), "patch");
});

test("renderReleaseBody merges dependency bullets into existing notes", () => {
  const updates = [
    { name: "vite", from: "7.1.0", to: "7.1.2" },
    { name: "tauri-build", from: "2.7.5", to: "2.7.6" },
    { name: "actions/checkout", from: "6.0.0", to: "7.0.1" },
  ];
  const en = renderReleaseBody({
    unreleased: "### Changed\n\n- Hand-written note.",
    human: [{ kind: "added", text: "Ignored because notes exist." }],
    updates,
    names,
    lang: "en",
  });
  assert.equal(
    en,
    [
      "### Changed",
      "",
      "- Hand-written note.",
      "- Updated npm packages: `vite` from 7.1.0 to 7.1.2.",
      "- Updated Rust crates: `tauri-build` from 2.7.5 to 2.7.6.",
      "- Updated GitHub Actions: `actions/checkout` from 6.0.0 to 7.0.1.",
    ].join("\n"),
  );
  const pt = renderReleaseBody({ unreleased: "", human: [], updates: updates.slice(0, 1), names, lang: "pt" });
  assert.equal(pt, "### Alterado\n\n- Atualizados pacotes npm: `vite` de 7.1.0 para 7.1.2.");
});

test("renderReleaseBody uses commit subjects when Unreleased is empty", () => {
  const body = renderReleaseBody({
    unreleased: "",
    human: [{ kind: "fixed", text: "Reconnect after sleep." }],
    updates: [],
    names,
    lang: "en",
  });
  assert.equal(body, "### Fixed\n\n- Reconnect after sleep.");
});

test("insertRelease keeps an empty Unreleased heading and moves the compare link", () => {
  const changelog = [
    "# Changelog",
    "",
    "## [Unreleased]",
    "",
    "### Changed",
    "",
    "- Pending note.",
    "",
    "## [1.10.5](https://github.com/bernardopg/ioruba/compare/v1.10.4...v1.10.5) (2026-11-25)",
    "",
    "- Old.",
    "",
    "[Unreleased]: https://github.com/bernardopg/ioruba/compare/v1.10.5...HEAD",
    "",
  ].join("\n");
  const output = insertRelease(changelog, {
    version: "1.10.6",
    previous: "1.10.5",
    date: "2026-12-01",
    body: "### Changed\n\n- Pending note.",
  });
  assert.equal(
    output,
    [
      "# Changelog",
      "",
      "## [Unreleased]",
      "",
      "## [1.10.6](https://github.com/bernardopg/ioruba/compare/v1.10.5...v1.10.6) (2026-12-01)",
      "",
      "### Changed",
      "",
      "- Pending note.",
      "",
      "## [1.10.5](https://github.com/bernardopg/ioruba/compare/v1.10.4...v1.10.5) (2026-11-25)",
      "",
      "- Old.",
      "",
      "[Unreleased]: https://github.com/bernardopg/ioruba/compare/v1.10.6...HEAD",
      "",
    ].join("\n"),
  );
  assert.throws(() => insertRelease(output, { version: "1.10.6", previous: "1.10.5", date: "x", body: "" }), /already/);
});

test("version bumps touch only the app entries", () => {
  const lock = JSON.stringify(
    { name: "ioruba", version: "1.0.0", packages: { "": { version: "1.0.0" }, "apps/desktop": { version: "1.0.0" }, "packages/shared": { version: "0.6.4" } } },
    null,
    2,
  );
  const bumped = JSON.parse(bumpPackageLock(lock, "1.0.1"));
  assert.equal(bumped.version, "1.0.1");
  assert.equal(bumped.packages["apps/desktop"].version, "1.0.1");
  assert.equal(bumped.packages["packages/shared"].version, "0.6.4");

  const toml = '[package]\nname = "ioruba-desktop"\nversion = "1.0.0"\n\n[dependencies]\nfoo = { version = "1.0.0" }\n';
  assert.equal(bumpCargoToml(toml, "1.0.1"), toml.replace('version = "1.0.0"\n\n', 'version = "1.0.1"\n\n'));

  const cargoLock = '[[package]]\nname = "foo"\nversion = "1.0.0"\n\n[[package]]\nname = "ioruba-desktop"\nversion = "1.0.0"\n';
  assert.equal(bumpCargoLock(cargoLock, "1.0.1"), cargoLock.replace(/1\.0\.0"\n$/, '1.0.1"\n'));
});

test("prepareRelease bumps every version source of the real repository", () => {
  const root = mkdtempSync(path.join(tmpdir(), "ioruba-release-"));
  const files = [
    "package.json",
    "package-lock.json",
    "CHANGELOG.md",
    "docs/translations/pt-br/root/CHANGELOG.md",
    "apps/desktop/package.json",
    "apps/desktop/src-tauri/tauri.conf.json",
    "apps/desktop/src-tauri/Cargo.toml",
    "apps/desktop/src-tauri/Cargo.lock",
  ];
  for (const file of files) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    cpSync(path.join(repoRoot, file), path.join(root, file));
  }
  const previous = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")).version;
  const rawCommits = log(["dependabot[bot]", singleCommit], ["dependabot[bot]", actionCommit]);

  assert.throws(() => prepareRelease({ root, rawCommits, lastTag: "v0.0.1", date: "2026-12-01" }), /last tag/);

  const result = prepareRelease({ root, rawCommits, lastTag: `v${previous}`, bump: "patch", date: "2026-12-01" });
  assert.equal(result.version, nextVersion(previous, "patch"));

  const read = (file) => readFileSync(path.join(root, file), "utf8");
  for (const file of ["package.json", "apps/desktop/package.json", "apps/desktop/src-tauri/tauri.conf.json"]) {
    assert.equal(JSON.parse(read(file)).version, result.version, file);
  }
  const lock = JSON.parse(read("package-lock.json"));
  assert.equal(lock.packages["apps/desktop"].version, result.version);
  assert.match(read("apps/desktop/src-tauri/Cargo.toml"), new RegExp(`\\nversion = "${result.version}"\\n`));
  assert.match(read("apps/desktop/src-tauri/Cargo.lock"), new RegExp(`name = "ioruba-desktop"\\nversion = "${result.version}"`));
  assert.match(read("CHANGELOG.md"), new RegExp(`## \\[${result.version.replaceAll(".", "\\.")}\\]\\(.*\\) \\(2026-12-01\\)`));
  assert.match(read("CHANGELOG.md"), /Updated Rust crates: `tauri-build` from 2\.7\.5 to 2\.7\.6\./);
  assert.match(read("CHANGELOG.md"), /Updated GitHub Actions: `actions\/checkout` from 6\.0\.0 to 7\.0\.1\./);
  assert.match(read("docs/translations/pt-br/root/CHANGELOG.md"), /Atualizados crates Rust: `tauri-build` de 2\.7\.5 para 2\.7\.6\./);
  writeFileSync(path.join(root, "done"), "");
});
