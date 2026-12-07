<div align="center">

<a href="https://ioruba.bebitterbebetter.com.br"><img src="docs/assets/banner.png" alt="Ioruba: your desktop audio, on real knobs" width="100%" /></a>

**An Arduino and three potentiometers become a physical mixer for your computer:<br />master volume, the apps you choose and your microphone, one knob each.**

<br />

[![Latest release](https://img.shields.io/github/v/release/bernardopg/ioruba?style=flat-square&label=release&labelColor=11171a&color=e0954f)](https://github.com/bernardopg/ioruba/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/bernardopg/ioruba/ci.yml?branch=main&style=flat-square&label=CI&labelColor=11171a&color=2fc4b2)](https://github.com/bernardopg/ioruba/actions/workflows/ci.yml)
[![Platforms](https://img.shields.io/badge/Linux%20·%20Windows%20·%20macOS-desktop-2fc4b2?style=flat-square&labelColor=11171a)](#platforms)
[![License: MIT](https://img.shields.io/badge/license-MIT-ece6dc?style=flat-square&labelColor=11171a)](LICENSE)

**[Download](https://github.com/bernardopg/ioruba/releases/latest)** &nbsp;·&nbsp;
**[Documentation](https://ioruba.bebitterbebetter.com.br)** &nbsp;·&nbsp;
**[Build the controller](docs/guides/hardware-setup.md)** &nbsp;·&nbsp;
**[Português](docs/translations/pt-br/root/README.md)**

</div>

<br />

<p align="center">
  <img src="docs/assets/screenshot.png" alt="Ioruba mixer: three channels (master volume, applications, microphone) with knob readouts and live levels" width="100%" />
</p>

## Why Ioruba

Keyboard shortcuts and tray sliders make you hunt for the right volume. A knob
is always in the same place. Ioruba gives each sound source on your desk its
own physical control, and shows you that the hardware, the serial link and the
audio backend are alive while you use it.

- **Built from cheap parts.** An Arduino Nano, three 10 kΩ potentiometers and
  a USB cable. The firmware also runs on Uno, Mega 2560, Leonardo/Micro, ESP32,
  RP2040/Pico and ESP8266, with 1 to 16 knobs, buttons and rotary encoders.
- **Control what you actually hear.** On Linux, each knob can drive the master
  output, specific applications (Spotify, a browser, a game), any sink or any
  source. Windows and macOS control the default output.
- **Feels like an instrument.** Live levels, calibration per knob, dead zone
  and smoothing, mute and media buttons, and a connection state you cannot
  miss.
- **Profiles you can trust.** Presets, a visual editor and raw JSON, import
  and export, and automatic recovery when a saved state is damaged.
- **Diagnostics built in.** Hardware identity from the firmware handshake,
  telemetry, session statistics and a persistent watch log.
- **Lives on your desktop.** Tray icon, `Ctrl+Alt+I` to show or hide the
  window, launch on login, release notes in the app and signed updates.
- **Verified releases.** Checksums, GitHub build provenance and a signed
  updater feed. The interface speaks English, Portuguese (Brazil) and Spanish.

## Get started

### 1. Build the controller

<img src="docs/assets/brand/hero-device.jpg" alt="Concept render of an Ioruba controller: graphite enclosure, three copper knobs, an Arduino Nano behind a smoked window" align="right" width="42%" />

You need:

- 1 × Arduino Nano (ATmega328P)
- 3 × 10 kΩ linear potentiometers
- 1 × USB data cable, jumper wires
- a breadboard, perfboard or enclosure

Wire the wipers to `A0`, `A1` and `A2`, share `5V` and `GND`, and flash the
firmware. The [hardware guide](docs/guides/hardware-setup.md) has the wiring
map for every board and the [Nano setup](NANO_SETUP.md) walks through
`arduino-cli`.

<br clear="right" />

### 2. Install the app

**Linux and macOS**

```bash
curl -fsSL https://raw.githubusercontent.com/bernardopg/ioruba/main/scripts/install.sh | sh
```

**Windows** (PowerShell)

```powershell
irm https://raw.githubusercontent.com/bernardopg/ioruba/main/scripts/install.ps1 | iex
```

The installers pick the right asset for your system and refuse any file whose
checksum does not match `SHA256SUMS.txt`. Read
[`install.sh`](scripts/install.sh) and [`install.ps1`](scripts/install.ps1)
before piping them into a shell.

<details>
<summary><b>Package managers, installer options and manual downloads</b></summary>

<br />

| System | Command |
| --- | --- |
| Arch Linux | `yay -S ioruba-desktop` (source) or `yay -S ioruba-desktop-bin` (prebuilt) |
| Debian / Ubuntu | `sudo apt install ./Ioruba_*_amd64.deb` |
| Fedora / RHEL | `sudo dnf install ./Ioruba-*.x86_64.rpm` |
| Homebrew | `brew tap bernardopg/ioruba && brew install --cask ioruba` |
| Scoop | `scoop bucket add ioruba https://github.com/bernardopg/scoop-ioruba && scoop install ioruba` |

Installer options:

```bash
./scripts/install.sh --version v1.11.0
./scripts/install.sh --type appimage   # Linux default: ~/.local/bin/ioruba.AppImage
./scripts/install.sh --type deb        # or rpm
./scripts/install.sh --dir "$HOME/.local/bin"
```

```powershell
.\scripts\install.ps1 -Version v1.11.0 -Type msi   # default
.\scripts\install.ps1 -Type nsis
```

macOS installs to `/Applications` when it is writable, otherwise to
`~/Applications`. Every asset is also on the
[release page](https://github.com/bernardopg/ioruba/releases/latest); see
[Release distribution](docs/guides/release-distribution.md) for signing and
updater details.

</details>

### 3. Map your knobs

1. Plug in the controller and open Ioruba. It finds the serial port; pick it
   by hand if you have more than one board.
2. Wait for the handshake: the status turns **Connected** and the knobs move
   on screen.
3. Open **Profiles** to start from a preset, or **Editor** to choose a target
   for each knob.
4. On Linux, start the apps you want to control, then press **Refresh audio**.

No hardware yet? Press **Try demo** to drive the interface with simulated
knobs; system audio stays untouched.

The default profile maps the three knobs like this:

| Knob | Label | Target |
| --- | --- | --- |
| 1 | Master Volume | default output |
| 2 | Applications | Spotify, Google Chrome and Firefox |
| 3 | Microphone | default microphone |

The [Quick start](QUICKSTART.md) covers each step in detail, and the
[support playbook](docs/debug/support.md) covers serial, audio and update
problems.

## Platforms

| Platform | Audio control | Packages |
| --- | --- | --- |
| **Linux** | Full: master, applications, sinks and sources through `pactl` (PulseAudio or PipeWire) | AppImage, `.deb`, `.rpm`, AUR |
| **Windows** | Default output volume and mute through WASAPI | MSI, NSIS, Scoop, winget manifest |
| **macOS** | Default output volume through CoreAudio | Apple Silicon and Intel app bundles, Homebrew cask |

Serial input, profiles, demo mode, telemetry and diagnostics work on all three.

> [!NOTE]
> The project has no Apple Developer ID or Windows Authenticode certificate,
> so the bundles carry no platform signature: Windows SmartScreen shows
> *unrecognized app* (choose **More info → Run anyway**) and the macOS
> installer and cask remove the quarantine flag. Verify any download with
> `SHA256SUMS.txt` or `gh attestation verify <asset> --repo bernardopg/ioruba`.
> In-app updates are signed with the project's own key and always verified
> before they install.

## How it works

```text
knob ─▶ Arduino firmware ─▶ USB serial ─▶ shared TypeScript parser ─▶ app state ─▶ Tauri command ─▶ OS audio
```

The firmware announces itself, then streams one frame per change:

```text
HELLO board=Ioruba Nano; fw=0.6.3; protocol=2; knobs=3; mcu=ATmega328P; adcBits=10; threshold=4; deadzone=7; smooth=75; mins=0,0,0; maxs=1023,1023,1023
512|768|1023
```

The serial link runs at **115200 baud**. The parser normalises each value
against the board's ADC resolution (10-bit on AVR, 12-bit on ESP32 and
RP2040) and still accepts the legacy `P1:512` format.

<details>
<summary><b>Architecture and repository map</b></summary>

<br />

| Layer | Path | Responsibility |
| --- | --- | --- |
| Firmware | `firmware/arduino/ioruba-controller` | Reads controls, stores calibration in EEPROM, emits handshake, knob and event frames. |
| Shared domain | `packages/shared` | Types, defaults, profile validation, protocol parsing, presets and knob-to-value math. |
| Desktop UI | `apps/desktop/src` | React 19 interface: serial session, state store, profile editor, telemetry, diagnostics, updater. |
| Rust shell | `apps/desktop/src-tauri` | Tauri 2: persistence, watch log, desktop integration and the platform audio backends. |
| Docs site | `docs-site`, `scripts/site` | Theme and renderer of [ioruba.bebitterbebetter.com.br](https://ioruba.bebitterbebetter.com.br). |
| Brand | `scripts/brand`, `docs/assets/brand` | Mark, logos, icons and artwork ([brand guide](docs/guides/brand.md)). |
| Automation | `.github/workflows` | CI, CodeQL, secret scanning, dependency queue, release train, docs deploy. |

Protocol and runtime-math changes belong in `packages/shared`, so the app and
its tests share one behaviour.

</details>

## Develop

Requires Node.js 26.14+ with npm 12.2+, stable Rust (1.100+), the
[Tauri Linux libraries](https://v2.tauri.app/start/prerequisites/), and
`arduino-cli` for firmware builds.

```bash
git clone https://github.com/bernardopg/ioruba.git && cd ioruba
npm install
npm run verify          # typecheck, all tests, frontend build
npm run desktop:watch   # the full Tauri app with serial and audio
```

<details>
<summary><b>More commands</b></summary>

<br />

| Command | Purpose |
| --- | --- |
| `npm run desktop:dev` | Vite frontend only, on port 1420, for fast UI work. |
| `npm run desktop:tauri:build` | Release binary without installers. |
| `npm run firmware:compile` | Compile the Nano firmware (`firmware:compile:matrix` for every AVR board). |
| `npm run ci` | `verify` plus the Nano firmware. |
| `npm run release:check` | The full local release gate: audits, firmware matrix, scripts, packaging, secret scans, docs. |
| `npm run docs:serve` | Build the documentation site and serve it on port 4000. |
| `npm run brand:generate` | Regenerate the brand kit; then `npm run desktop:icons` for the app icons. |

[TESTING.md](TESTING.md) lists every check that CI runs.

</details>

<details>
<summary><b>Where Ioruba keeps your data</b></summary>

<br />

| OS | Directory |
| --- | --- |
| Linux | `~/.config/io.ioruba.desktop/` |
| macOS | `~/Library/Application Support/io.ioruba.desktop/` |
| Windows | `%APPDATA%\io.ioruba.desktop\` |

`ioruba-state.json` holds profiles and settings, `ioruba-watch.log` the watch
events (trimmed at about 1 MiB), and `ioruba-state.backup.*.json` a copy made
whenever a damaged state had to be replaced. Deleting `ioruba-state.json`
resets the app to safe defaults; back the directory up first to keep custom
profiles.

</details>

## Documentation

The full documentation lives at
**[ioruba.bebitterbebetter.com.br](https://ioruba.bebitterbebetter.com.br)**,
in English and Portuguese.

| Start | Configure and fix | Project |
| --- | --- | --- |
| [Quick start](QUICKSTART.md) | [Profile examples](docs/guides/profile-examples.md) | [Contributing](CONTRIBUTING.md) |
| [Hardware setup](docs/guides/hardware-setup.md) | [Support playbook](docs/debug/support.md) | [Changelog](CHANGELOG.md) |
| [Nano setup](NANO_SETUP.md) | [Audio backend contract](docs/guides/audio-backend-contract.md) | [Roadmap](docs/roadmap.md) |
| [Português](docs/translations/pt-br/README.md) | [Release distribution](docs/guides/release-distribution.md) | [Brand](docs/guides/brand.md) |

## Contribute

Code, new boards, documentation and translations are all welcome. Read
[CONTRIBUTING.md](CONTRIBUTING.md) and run the checks for your change before
opening a pull request. Dependency updates merge and release by themselves
([repository automation](docs/guides/automation.md)).

If Ioruba earns a place on your desk, you can
[support its maintenance](FUNDING.md).

<br />

<div align="center">

<img src="docs/assets/brand/ioruba-app-icon.svg" alt="" width="40" />

<sub>MIT © Bernardo Gomes · <a href="LICENSE">License</a></sub>

</div>
