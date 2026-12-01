<div align="center">

<a href="https://ioruba.bebitterbebetter.com.br/translations/pt-br/README.html"><img src="../../../assets/banner.png" alt="Ioruba: o áudio do seu desktop em knobs de verdade" width="100%" /></a>

**Um Arduino e três potenciômetros viram um mixer físico para o seu computador:<br />volume geral, os apps que você escolher e o microfone, um knob para cada.**

<br />

[![Última release](https://img.shields.io/github/v/release/bernardopg/ioruba?style=flat-square&label=release&labelColor=11171a&color=e0954f)](https://github.com/bernardopg/ioruba/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/bernardopg/ioruba/ci.yml?branch=main&style=flat-square&label=CI&labelColor=11171a&color=2fc4b2)](https://github.com/bernardopg/ioruba/actions/workflows/ci.yml)
[![Plataformas](https://img.shields.io/badge/Linux%20·%20Windows%20·%20macOS-desktop-2fc4b2?style=flat-square&labelColor=11171a)](#plataformas)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-ece6dc?style=flat-square&labelColor=11171a)](../../../../LICENSE)

**[Baixar](https://github.com/bernardopg/ioruba/releases/latest)** &nbsp;·&nbsp;
**[Documentação](https://ioruba.bebitterbebetter.com.br/translations/pt-br/README.html)** &nbsp;·&nbsp;
**[Montar o controlador](../guides/hardware-setup.md)** &nbsp;·&nbsp;
**[English](../../../../README.md)**

</div>

<br />

<p align="center">
  <img src="../../../assets/screenshot.png" alt="Mixer do Ioruba: três canais (volume geral, aplicativos, microfone) com leitura dos knobs e níveis ao vivo" width="100%" />
</p>

## Por que o Ioruba

Atalhos de teclado e sliders na bandeja fazem você procurar o volume certo. Um
knob está sempre no mesmo lugar. O Ioruba dá a cada fonte de som da sua mesa um
controle físico próprio e mostra, enquanto você usa, que o hardware, o link
serial e o backend de áudio estão vivos.

- **Feito com peças baratas.** Um Arduino Nano, três potenciômetros de 10 kΩ e
  um cabo USB. O firmware também roda em Uno, Mega 2560, Leonardo/Micro, ESP32,
  RP2040/Pico e ESP8266, com 1 a 16 knobs, botões e encoders rotativos.
- **Controle o que você realmente ouve.** No Linux, cada knob pode comandar a
  saída geral, aplicativos específicos (Spotify, um navegador, um jogo),
  qualquer sink ou qualquer source. Windows e macOS controlam a saída padrão.
- **Parece um instrumento.** Níveis ao vivo, calibração por knob, zona morta e
  suavização, botões de mudo e mídia, e um estado de conexão impossível de não
  ver.
- **Perfis confiáveis.** Presets, editor visual e JSON bruto, importação e
  exportação, e recuperação automática quando um estado salvo está danificado.
- **Diagnóstico embutido.** Identidade do hardware pelo handshake do firmware,
  telemetria, estatísticas da sessão e um log de watch persistente.
- **Mora no seu desktop.** Ícone na bandeja, `Ctrl+Alt+I` para mostrar ou
  esconder a janela, início junto com o login, notas de versão no app e
  atualizações assinadas.
- **Releases verificáveis.** Checksums, proveniência de build do GitHub e um
  feed de atualização assinado. A interface fala português (Brasil), inglês e
  espanhol.

## Comece

### 1. Monte o controlador

<img src="../../../assets/brand/hero-device.jpg" alt="Render conceitual de um controlador Ioruba: caixa grafite, três knobs de cobre e um Arduino Nano atrás de uma janela fumê" align="right" width="42%" />

Você precisa de:

- 1 × Arduino Nano (ATmega328P)
- 3 × potenciômetros lineares de 10 kΩ
- 1 × cabo USB de dados e jumpers
- protoboard, placa perfurada ou uma caixa

Ligue os terminais centrais em `A0`, `A1` e `A2`, compartilhe `5V` e `GND` e
grave o firmware. O [guia de hardware](../guides/hardware-setup.md) tem o mapa
de ligação de cada placa e o [setup do Nano](NANO_SETUP.md) mostra o passo a
passo com o `arduino-cli`.

<br clear="right" />

### 2. Instale o app

**Linux e macOS**

```bash
curl -fsSL https://raw.githubusercontent.com/bernardopg/ioruba/main/scripts/install.sh | sh
```

**Windows** (PowerShell)

```powershell
irm https://raw.githubusercontent.com/bernardopg/ioruba/main/scripts/install.ps1 | iex
```

Os instaladores escolhem o arquivo certo para o seu sistema e recusam qualquer
arquivo cujo checksum não bata com o `SHA256SUMS.txt`. Leia o
[`install.sh`](../../../../scripts/install.sh) e o
[`install.ps1`](../../../../scripts/install.ps1) antes de executá-los via pipe.

<details>
<summary><b>Gerenciadores de pacote, opções do instalador e downloads manuais</b></summary>

<br />

| Sistema | Comando |
| --- | --- |
| Arch Linux | `yay -S ioruba-desktop` (código-fonte) ou `yay -S ioruba-desktop-bin` (pré-compilado) |
| Debian / Ubuntu | `sudo apt install ./Ioruba_*_amd64.deb` |
| Fedora / RHEL | `sudo dnf install ./Ioruba-*.x86_64.rpm` |
| Homebrew | `brew tap bernardopg/ioruba && brew install --cask ioruba` |
| Scoop | `scoop bucket add ioruba https://github.com/bernardopg/scoop-ioruba && scoop install ioruba` |

Opções do instalador:

```bash
./scripts/install.sh --version v1.11.0
./scripts/install.sh --type appimage   # padrão no Linux: ~/.local/bin/ioruba.AppImage
./scripts/install.sh --type deb        # ou rpm
./scripts/install.sh --dir "$HOME/.local/bin"
```

```powershell
.\scripts\install.ps1 -Version v1.11.0 -Type msi   # padrão
.\scripts\install.ps1 -Type nsis
```

No macOS, a instalação vai para `/Applications` quando há permissão de escrita
e, se não houver, para `~/Applications`. Todos os arquivos também estão na
[página da release](https://github.com/bernardopg/ioruba/releases/latest); veja
[Release distribution](../../../guides/release-distribution.md) (em inglês)
para detalhes de assinatura e atualização.

</details>

### 3. Associe os knobs

1. Conecte o controlador e abra o Ioruba. Ele encontra a porta serial; escolha
   à mão se houver mais de uma placa.
2. Aguarde o handshake: o status muda para **Conectado** e os knobs se mexem na
   tela.
3. Abra **Perfis** para começar de um preset, ou o **Editor** para escolher um
   alvo para cada knob.
4. No Linux, abra os apps que quer controlar e clique em **Atualizar áudio**.

Ainda sem hardware? Clique em **Experimentar demo** para mexer na interface com
knobs simulados; o áudio do sistema não muda.

O perfil padrão associa os três knobs assim:

| Knob | Rótulo | Alvo |
| --- | --- | --- |
| 1 | Master Volume | saída padrão |
| 2 | Applications | Spotify, Google Chrome e Firefox |
| 3 | Microphone | microfone padrão |

O [Início rápido](QUICKSTART.md) detalha cada passo e o
[playbook de suporte](../debug/support.md) cobre problemas de serial, áudio e
atualização.

## Plataformas

| Plataforma | Controle de áudio | Pacotes |
| --- | --- | --- |
| **Linux** | Completo: saída geral, aplicativos, sinks e sources via `pactl` (PulseAudio ou PipeWire) | AppImage, `.deb`, `.rpm`, AUR |
| **Windows** | Volume e mudo da saída padrão via WASAPI | MSI, NSIS, Scoop, manifesto winget |
| **macOS** | Volume da saída padrão via CoreAudio | Apps para Apple Silicon e Intel, cask do Homebrew |

Entrada serial, perfis, modo demo, telemetria e diagnóstico funcionam nas três.

> [!NOTE]
> O projeto não tem Apple Developer ID nem certificado Authenticode do Windows,
> então os pacotes não têm assinatura da plataforma: o SmartScreen do Windows
> mostra *aplicativo não reconhecido* (escolha **Mais informações → Executar
> assim mesmo**) e o instalador e o cask do macOS removem a marca de
> quarentena. Confira qualquer download com o `SHA256SUMS.txt` ou com
> `gh attestation verify <arquivo> --repo bernardopg/ioruba`. As atualizações
> dentro do app são assinadas com a chave do próprio projeto e sempre
> verificadas antes da instalação.

## Como funciona

```text
knob ─▶ firmware Arduino ─▶ serial USB ─▶ parser TypeScript compartilhado ─▶ estado do app ─▶ comando Tauri ─▶ áudio do SO
```

O firmware se apresenta e depois envia um frame a cada mudança:

```text
HELLO board=Ioruba Nano; fw=0.6.3; protocol=2; knobs=3; mcu=ATmega328P; adcBits=10; threshold=4; deadzone=7; smooth=75; mins=0,0,0; maxs=1023,1023,1023
512|768|1023
```

O link serial roda a **115200 baud**. O parser normaliza cada valor pela
resolução do ADC da placa (10 bits no AVR, 12 bits no ESP32 e no RP2040) e
ainda aceita o formato legado `P1:512`.

<details>
<summary><b>Arquitetura e mapa do repositório</b></summary>

<br />

| Camada | Caminho | Responsabilidade |
| --- | --- | --- |
| Firmware | `firmware/arduino/ioruba-controller` | Lê os controles, guarda a calibração na EEPROM, emite frames de handshake, knobs e eventos. |
| Domínio compartilhado | `packages/shared` | Tipos, defaults, validação de perfis, parser do protocolo, presets e matemática dos knobs. |
| UI desktop | `apps/desktop/src` | Interface React 19: sessão serial, estado, editor de perfis, telemetria, diagnóstico, atualizador. |
| Shell Rust | `apps/desktop/src-tauri` | Tauri 2: persistência, log de watch, integração com o desktop e os backends de áudio. |
| Site de docs | `docs-site`, `scripts/site` | Tema e renderizador de [ioruba.bebitterbebetter.com.br](https://ioruba.bebitterbebetter.com.br). |
| Marca | `scripts/brand`, `docs/assets/brand` | Símbolo, logos, ícones e artes ([guia de marca](../guides/brand.md)). |
| Automação | `.github/workflows` | CI, CodeQL, varredura de segredos, fila de dependências, release train, deploy das docs. |

Mudanças de protocolo e da matemática de runtime ficam em `packages/shared`,
para que o app e os testes compartilhem um único comportamento.

</details>

## Desenvolva

Requer Node.js 26.13+ com npm 12.2+, Rust estável (1.100+), as
[bibliotecas do Tauri para Linux](https://v2.tauri.app/start/prerequisites/) e
o `arduino-cli` para compilar o firmware.

```bash
git clone https://github.com/bernardopg/ioruba.git && cd ioruba
npm install
npm run verify          # typecheck, todos os testes, build do frontend
npm run desktop:watch   # o app Tauri completo, com serial e áudio
```

<details>
<summary><b>Mais comandos</b></summary>

<br />

| Comando | Para quê |
| --- | --- |
| `npm run desktop:dev` | Só o frontend Vite, na porta 1420, para iterar rápido na UI. |
| `npm run desktop:tauri:build` | Binário release sem instaladores. |
| `npm run firmware:compile` | Compila o firmware do Nano (`firmware:compile:matrix` para todas as placas AVR). |
| `npm run ci` | `verify` mais o firmware do Nano. |
| `npm run release:check` | O gate local completo de release: auditorias, matriz de firmware, scripts, empacotamento, varredura de segredos, docs. |
| `npm run docs:serve` | Gera o site de documentação e serve na porta 4000. |
| `npm run brand:generate` | Regenera o kit de marca; depois `npm run desktop:icons` para os ícones do app. |

O [TESTING.md](TESTING.md) lista todas as verificações do CI.

</details>

<details>
<summary><b>Onde o Ioruba guarda seus dados</b></summary>

<br />

| SO | Diretório |
| --- | --- |
| Linux | `~/.config/io.ioruba.desktop/` |
| macOS | `~/Library/Application Support/io.ioruba.desktop/` |
| Windows | `%APPDATA%\io.ioruba.desktop\` |

O `ioruba-state.json` guarda perfis e configurações, o `ioruba-watch.log` os
eventos de watch (cortado em cerca de 1 MiB) e o `ioruba-state.backup.*.json`
uma cópia feita sempre que um estado danificado precisou ser substituído.
Apagar o `ioruba-state.json` volta o app a padrões seguros; faça backup do
diretório antes para manter perfis personalizados.

</details>

## Documentação

A documentação completa fica em
**[ioruba.bebitterbebetter.com.br](https://ioruba.bebitterbebetter.com.br/translations/pt-br/README.html)**,
em português e inglês.

| Comece | Configure e resolva | Projeto |
| --- | --- | --- |
| [Início rápido](QUICKSTART.md) | [Exemplos de perfil](../guides/profile-examples.md) | [Contribuição](CONTRIBUTING.md) |
| [Setup de hardware](../guides/hardware-setup.md) | [Playbook de suporte](../debug/support.md) | [Changelog](CHANGELOG.md) |
| [Setup do Nano](NANO_SETUP.md) | [Contrato do backend de áudio](../guides/audio-backend-contract.md) | [Roadmap](../../../roadmap.md) |
| [Índice PT-BR](../README.md) | [Testes](TESTING.md) | [Marca](../guides/brand.md) |

## Contribua

Código, novas placas, documentação e traduções são bem-vindos. Leia o
[CONTRIBUTING.md](CONTRIBUTING.md) e rode as verificações da sua mudança antes
de abrir um pull request. Atualizações de dependências são mescladas e
lançadas sozinhas ([automação do repositório](../guides/automation.md)).

Se o Ioruba ganhou um lugar na sua mesa, você pode
[apoiar a manutenção](FUNDING.md).

<br />

<div align="center">

<img src="../../../assets/brand/ioruba-app-icon.svg" alt="" width="40" />

<sub>MIT © Bernardo Gomes · <a href="../../../../LICENSE">Licença</a></sub>

</div>
