# Repository automation

Dependency updates, releases, branch cleanup, the documentation deploy and a
weekly health check run on GitHub Actions without the owner. The owner is
notified only when something needs a decision or a fix.

## Weekly flow

| When (America/Sao_Paulo) | What happens | Workflow |
| --- | --- | --- |
| Monday 06:00 | Dependabot opens at most one pull request per ecosystem and kind: npm, Cargo and GitHub Actions, minor+patch and major groups. | `.github/dependabot.yml` |
| Minutes later | The full CI runs on each pull request. When it finishes, the *Automation* job dispatches the queue. | `ci.yml` |
| As each CI finishes | The queue merges one pull request at a time, after the full CI passed on a commit that is up to date with `main`. | `dependabot-queue.yml` |
| After the last merge | The CI of `main` passes and the *Automation* job dispatches the release train. | `ci.yml` |
| 2 h after the newest Dependabot pull request | The release train writes the release commit and tag, and dispatches the release. | `auto-release.yml` |
| Right after | Bundles, updater feed, package managers and AUR are published; failures alert the owner. | `release.yml` |
| Sunday 09:00 | Health check: full CI on `main`, latest release, updater feed, AUR, sites, TLS. | `health.yml` |
| Every hour | Merged branches are deleted; checks missing on `main` are started; a red `main` alerts the owner. | `maintenance.yml` |

## Dependabot queue

`dependabot-queue.yml` runs when the CI of a Dependabot branch finishes, every
hour as a safety net, and by hand (`gh workflow run dependabot-queue.yml`).
It only reads metadata and calls the GitHub API: it never checks out or runs
pull request code.

1. **Classification**, from the `update-type` in the Dependabot commit message:
   - patch or minor: label `automerge`;
   - major, or no classification: label `needs-review`, the owner is assigned
     and mentioned. Add `automerge` to approve it; close it to refuse it.
2. **Up to date with `main`**: a pull request behind `main` is rebased on it
   and its CI starts again. With a conflict, the queue asks Dependabot to
   rebase (`@dependabot rebase`) and moves on.
3. **Merge**: when the *CI Result* check is green on the exact head commit and
   no other check (CodeQL, secret scan, external statuses) failed, the queue
   squash-merges with `--match-head-commit`, deletes the branch and starts the
   checks of the new `main`.
4. **Failure**: the failed jobs run once more. A second failure labels the pull
   request `needs-attention`, assigns and mentions the owner, and the queue
   skips it until a new commit arrives (or the label is removed).

Only one pull request is in flight (rebased, waiting for CI) at a time, so each
merge was tested against the `main` it lands on. Commits by anyone other than
Dependabot or the owner stop the queue for that pull request.

*CI Result* is the aggregate job of `ci.yml`: it passes only when every CI job
passed, including **Tauri Shell Build (Linux)** (the release-profile desktop
binary), the macOS and Windows native audio smoke tests and the firmware
matrix.

## Release train

`auto-release.yml` runs after the CI of `main` passes, every 3 hours, and by
hand. It releases only when all of these hold:

- the repository variable `AUTO_RELEASE` is not `false`;
- `main` has commits since the last tag, at least one from Dependabot (a manual
  run with `force` skips this);
- no Dependabot pull request is still queued (`automerge` without
  `needs-attention`); majors waiting for review do not hold the release back;
- no Dependabot pull request was blocked (`needs-attention`) in the last
  24 hours, so a transient failure that the owner reruns does not split the
  week's release; after 24 hours the rest ships without it;
- the newest Dependabot pull request was opened at least 2 hours ago, so the
  Monday batch is complete.

A person's manual dispatch skips the last two rules.
- *CI Result* is green on the `main` commit.

`scripts/release/prepare-release.mjs` then bumps every version source
(`package.json`, `apps/desktop/package.json`, `package-lock.json`,
`tauri.conf.json`, `Cargo.toml`, `Cargo.lock`) and writes the new section of
`CHANGELOG.md` and of its PT-BR mirror:

- notes under `## [Unreleased]` move into the release;
- the dependency updates are listed under *Changed* / *Alterado*, grouped as
  npm packages, Rust crates and GitHub Actions;
- with no Unreleased notes, `feat:` and `fix:` commit subjects fill *Added* and
  *Fixed* (English only).

The bump is a patch, or a minor when Unreleased has `### Added` or a `feat:`
commit. The train never makes a major release. The commit
`chore(release): prepare vX.Y.Z` and the annotated tag are pushed in one
atomic push, then `release.yml` is dispatched for the tag.

Pause the train with `gh variable set AUTO_RELEASE --body false`; resume with
`gh variable delete AUTO_RELEASE`. Release by hand at any time with
`gh workflow run auto-release.yml -f bump=minor -f force=true`, or with the
manual steps in [Release distribution](release-distribution.md).

## Notifications

The automation stays silent while everything passes. It notifies the owner in
two ways, both on GitHub:

- **On the pull request**: `needs-review` (major) and `needs-attention`
  (blocked) assign the owner and mention them.
- **`automation-alert` issues**, assigned to the owner, one per problem:
  `release` (a job of `release.yml` failed), `release-train`, `main-ci` (the CI
  of `main` is red) and `health`. Repeated failures comment on the open issue
  once per distinct message; the issue closes by itself when the next run
  passes.

To receive only these, set the repository *Watch* to *Participating and
@mentions*: Dependabot's own pull request notifications then stop, and
assignments and mentions still arrive.

## Branches

`gh pr merge` with `GITHUB_TOKEN` sends no `push` or `closed` event, so no
workflow starts on `main` and the repository auto-delete skips the branch.
The queue deletes the branch it merges; `maintenance.yml` deletes every other
merged branch whose tip is on `main` (or whose head is the merged commit) and
starts CI, CodeQL, the secret scan and the docs site for a `main` commit that
has no run yet.

Locally, after pulling: `git fetch --prune` and `git branch --merged main` list
what can go.

## Documentation site

`docs-site.yml` renders the site with `scripts/site/build.mjs` (the build
fails on any broken internal link) and publishes it to **Hostinger**,
`https://ioruba.bebitterbebetter.com.br`. The subdomain's document root is
`public_html/ioruba` inside the BeBitter site, whose deploy excludes that
directory (`scripts/deploy.ts` in BeBitter). The deploy checks the path
against the subdomain pattern and the `.ioruba-docs-root` marker, takes a
backup to `~/backups/ioruba-docs` (5 kept), syncs with
`rsync --delete --delay-updates`, smoke-tests the live site (the new
`revision.txt`, pages, assets, search index, 404, HTTPS redirect) and
restores the backup when the smoke test fails.

GitHub Pages is no longer deployed. `https://bernardopg.github.io/ioruba/`
serves a one-off redirect stub that sends every old path to the same path on
the new domain.

The `hostinger-docs` environment holds the SSH key (`HOSTINGER_SSH_KEY`, a key
used only by this deploy), the pinned host key (`HOSTINGER_KNOWN_HOSTS`) and
the variables `HOSTINGER_HOST`, `HOSTINGER_PORT`, `HOSTINGER_USER`,
`HOSTINGER_DOCS_PATH` and `DOCS_SITE_URL`. Only `main` can deploy to it. To
revoke the key, remove the `ioruba-docs-deploy@github-actions` line from
`~/.ssh/authorized_keys` on the server.

## Settings this relies on

- Every workflow and job declares its own `permissions`, so the result does
  not depend on the repository default for `GITHUB_TOKEN`.
- *Allow auto-merge* and *Automatically delete head branches* are on.
- Labels: `automerge`, `needs-review`, `needs-attention` and
  `automation-alert` (the workflows create them when missing).
- `release.yml` and `health.yml` reuse `ci.yml` and grant it `actions: write`
  only because the skipped *Automation* job declares it.
