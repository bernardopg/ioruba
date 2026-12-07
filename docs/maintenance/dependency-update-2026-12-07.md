# Dependency update — 2026-12-07

Consolidates the open Dependabot PRs (#213 `softprops/action-gh-release`,
#214 npm minor/patch group) and the updates Dependabot did not propose yet
(cooldown, major versions or untracked pins). Checked npm `latest`, crates.io
non-yanked stable releases, Node's release index and upstream GitHub Action
releases/tags. Prereleases were not selected (Tauri 3.0 is still alpha, Node 27
is still alpha), so the app stays on the Tauri 2.x and Node 26 LTS lines.

## Updates

- Node.js 26.13.1 → 26.14.0 (LTS "Lithium"); npm 12.2.2 → 12.2.3. Synchronized
  `.nvmrc`, root engines/packageManager, the setup steps of every workflow and
  the contributor guides.
- Rust floor (`rust-version`) 1.100.0 → 1.100.1, the current stable.
- Tauri 2.12.7 → 2.13.0, tauri-build 2.7.6 → 2.8.0, wry 0.57 → 0.58,
  tao 0.37 → 0.38, tray-icon 0.25 → 0.27, muda 0.20 → 0.22. On Linux, wry now
  resolves gtk-rs 0.19 / glib 0.22 / webkit2gtk-rs 3.1 (still GTK3 and the
  `webkit2gtk-4.1` system library, so the AUR and Debian dependencies are
  unchanged).
- The vendored `glib` 0.18.5 backport of `GHSA-wrw7-89jp-8q8g`
  (`RUSTSEC-2024-0429`) is gone: its removal condition (Tauri's Linux stack
  leaving `glib` 0.18.x) is met. The app's own `glib` dependency (the
  libayatana-appindicator log filter in `lib.rs`) moved to 0.22, the line the
  runtime already resolves, so no second `glib` is compiled. Removed with it:
  the `[patch.crates-io]` block, `src-tauri/vendor/`, the CI "glib vendor
  patch" guard, the Dependabot `glib` ignore and the CodeQL vendor exclusion.
- Rust crates: `tauri-plugin-dialog` 2.8.4 → 2.9.0,
  `tauri-plugin-serialplugin` 4.2.2 → 4.2.6, `windows` 0.62.2 → 0.101.0,
  `auto-launch` 0.6.0 → 0.6.1, `serde_json` 1.0.154 → 1.0.157. `cargo update`
  moved compatible transitive crates (`zip` 9.9.0 among them). Tauri itself
  still pulls `windows` 0.62 on Windows, so both lines are compiled there.
- npm: `@tauri-apps/api` and `@tauri-apps/cli` 2.13.0, `vite` 8.4.1,
  `vitest` and `@vitest/coverage-v8` 5.1.2, `lucide-react` 1.88.0,
  `@radix-ui/react-switch` 1.4.3, `@radix-ui/react-tabs` 1.2.3,
  `tailwind-merge` 3.7.3, `@vitejs/plugin-react` 6.3.1, `@fontsource/*` 5.3.1,
  `@types/node` 26.6.11, `@types/react` 19.3.3. Regenerated the npm lockfile.
- GitHub Actions: `actions/setup-node` 7.1.0 → 7.2.0,
  `softprops/action-gh-release` 3.0.4 → 3.0.5 (SHA pins resolved from the
  release tags).

Already on their latest stable releases: the remaining Actions (checkout,
cache, upload/download-artifact, attest-build-provenance, CodeQL 4.39.5,
rust-cache, tauri-action, TruffleHog 3.100.1), Arduino CLI 1.6.0,
cargo-audit 0.23.0, gitleaks 8.30.1 and the esp8266 core 3.1.2.

## Intentionally retained

- `tray-icon` 0.28.0 (2026-12-03) is not taken directly: it is a transitive
  dependency of Tauri, which pins the 0.27 line.
- `dtolnay/rust-toolchain` stays on the `v1` branch pin (Dependabot ignores it).
- The esp8266 `elf2bin.py` workaround in CI stays: esp8266/Arduino#9034 is
  still unreleased after core 3.1.2.

## Validation

Locally with Node 24.23, npm 12.2.3 and Rust 1.100.1 (CI runs Node 26.14.0):

- `npm run verify` passed: 67 shared and 154 desktop tests, 46 Rust tests,
  frontend build.
- `cargo fmt --check` and `cargo clippy --all-targets -D warnings` passed.
- `npm audit`: 0 vulnerabilities.
- `cargo audit`: no vulnerabilities; four unmaintained warnings remain
  (chrono, zbus_names, zvariant, zvariant_derive). `proc-macro-error` left the
  graph with the GTK3 0.18 bindings.
- `npm run docs:test`, `docs:build`, `test:release` and `test:packaging` passed.
- `npm run desktop:tauri:build` produced the release binary; it still links
  `libwebkit2gtk-4.1.so.0` and `libgtk-3.so.0`.
- `dbus-run-session -- xvfb-run -a npm run test:linux:app`: 11 passed (no
  physical serial port attached). A private D-Bus session is needed when an
  installed Ioruba is running, because the single-instance plugin otherwise
  hands the test launch to that instance.

The Windows WASAPI backend (`windows` 0.101) cannot be compiled here without
the Windows SDK; the `Native Audio Smoke (windows-latest)` CI job runs clippy
and the Rust tests natively on Windows and macOS.
