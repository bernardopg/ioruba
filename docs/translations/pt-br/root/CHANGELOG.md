# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo.

> Este espelho PT-BR cobre as releases mais recentes e parte do histórico. Para
> a sequência completa e os links de comparação de todas as versões, consulte
> o [`CHANGELOG.md` canônico](../../../../CHANGELOG.md).

O formato segue [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto segue [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.11.3](https://github.com/bernardopg/ioruba/compare/v1.11.2...v1.11.3) (2026-12-21)

### Alterado

- Atualizados pacotes npm: `marked` de 18.4.0 para 18.4.1, `@radix-ui/react-switch` de 1.4.3 para 1.4.4, `@radix-ui/react-tabs` de 1.2.3 para 1.2.4, `lucide-react` de 1.88.0 para 1.91.0, `@tauri-apps/cli` de 2.13.0 para 2.13.1, `@types/node` de 26.6.11 para 26.6.12, `jsdom` de 31.0.1 para 31.3.0, `vite` de 8.4.1 para 8.4.2.
- Atualizados crates Rust: `serde` de 1.0.229 para 1.0.230, `tauri` de 2.13.0 para 2.13.1, `tauri-build` de 2.8.0 para 2.8.1.
- Atualizadas GitHub Actions: `github/codeql-action/init` de 4.39.5 para 4.39.6, `github/codeql-action/analyze` de 4.39.5 para 4.39.6, `softprops/action-gh-release` de 3.0.5 para 3.0.6.

## [1.11.2](https://github.com/bernardopg/ioruba/compare/v1.11.1...v1.11.2) (2026-12-07)

### Alterado

- Tauri 2.13 (tauri-build 2.8, wry 0.58, tao 0.38, tray-icon 0.27, muda 0.22). No Linux o runtime agora resolve gtk-rs 0.19 / glib 0.22 (ainda GTK3 e WebKitGTK 4.1), então o backport de segurança vendorizado do `glib` 0.18.5 para o `RUSTSEC-2024-0429`, o override em `[patch.crates-io]`, a guarda do CI e o ignore do `glib` no Dependabot foram removidos.
- Atualizados crates Rust: `tauri-plugin-dialog` 2.9.0, `tauri-plugin-serialplugin` 4.2.6, `windows` 0.101.0, `auto-launch` 0.6.1, `serde_json` 1.0.157, além de atualizações transitivas compatíveis (entre elas `zip` 9.9.0). Piso do Rust (`rust-version`) 1.100.0 → 1.100.1.
- Atualizados pacotes npm: `@tauri-apps/api` e `@tauri-apps/cli` 2.13.0, `vite` 8.4.1, `vitest` e `@vitest/coverage-v8` 5.1.2, `lucide-react` 1.88.0, `@radix-ui/react-switch` 1.4.3, `@radix-ui/react-tabs` 1.2.3, `tailwind-merge` 3.7.3, `@vitejs/plugin-react` 6.3.1, `@fontsource/*` 5.3.1 e pacotes de tipos.
- Toolchain: Node.js 26.13.1 → 26.14.0 e npm 12.2.2 → 12.2.3 (`.nvmrc`, engines, `packageManager`, workflows, guias de contribuição).
- Atualizadas GitHub Actions: `actions/setup-node` 7.1.0 → 7.2.0, `softprops/action-gh-release` 3.0.4 → 3.0.5.

## [1.11.1](https://github.com/bernardopg/ioruba/compare/v1.11.0...v1.11.1) (2026-12-04)

## [1.11.0](https://github.com/bernardopg/ioruba/compare/v1.10.6...v1.11.0) (2026-12-01)

### Alterado

- Nova identidade do Ioruba: um símbolo de knob (escala de 270°, arco de nível teal, tampa de cobre) substitui o ícone de três anéis no app, na bandeja, nos instaladores e no cabeçalho do app desktop. Logos, cores, tipografia e o kit de imagens estão no [guia de marca](../guides/brand.md) e são regenerados por `npm run brand:generate`.
- O site de documentação em <https://ioruba.bebitterbebetter.com.br> foi refeito: renderizador próprio (sem Jekyll) com busca, temas claro e escuro, sumário por página, código destacado com botão de copiar, fontes servidas pelo próprio site, imagens Open Graph e sitemap. O build falha em qualquer link interno quebrado.
- O GitHub Pages não recebe mais deploy: o `docs-site.yml` publica só na Hostinger, e os endereços antigos `bernardopg.github.io/ioruba` redirecionam para a mesma página no domínio novo.
- Atualizados pacotes npm: `lucide-react` de 1.77.0 para 1.79.0, `tauri-plugin-serialplugin-api` de 4.2.2 para 4.2.6.
- Atualizadas GitHub Actions: `github/codeql-action/init` de 4.39.3 para 4.39.5, `github/codeql-action/analyze` de 4.39.3 para 4.39.5, `trufflesecurity/trufflehog` de 3.100.0 para 3.100.1.

## [1.10.6](https://github.com/bernardopg/ioruba/compare/v1.10.5...v1.10.6) (2026-12-01)

### Alterado

- As atualizações de dependências agora são mescladas e lançadas sozinhas. O Dependabot agrupa as atualizações minor e patch de cada ecossistema num único PR semanal; uma fila as mescla uma por vez depois que o CI completo passa num commit atualizado com a `main`, e um release train publica a release patch quando a fila esvazia. Atualizações major esperam o dono. Falhas notificam o dono no GitHub. Veja [Automação do repositório](../guides/automation.md).
- O CI gera o binário desktop Linux em perfil release (`tauri build --no-bundle`) em todo PR, e um único check `CI Result` resume todos os jobs do CI.
- O site de documentação também é publicado em <https://ioruba.bebitterbebetter.com.br>, com backup e rollback automático a cada deploy.
- Um health check semanal roda o CI completo na `main` e confere os assets da última release, o feed do updater, os pacotes do AUR e os sites de documentação.
- Atualizados crates Rust: `tauri-plugin-serialplugin` de 4.2.2 para 4.2.6.

## [1.10.5](https://github.com/bernardopg/ioruba/compare/v1.10.4...v1.10.5) (2026-11-25)

### Segurança

- Atualizados `url` para 2.5.9 e `cookie` para 0.18.3 para corrigir [RUSTSEC-2026-0592](https://rustsec.org/advisories/RUSTSEC-2026-0592.html) e [RUSTSEC-2026-0594](https://rustsec.org/advisories/RUSTSEC-2026-0594.html). `form_urlencoded` também foi atualizado para 1.2.3.
- Atualizada a ação do TruffleHog para 3.100.0 e migrado o CI para Gitleaks 8.30.1. O CI verifica o download do Gitleaks com SHA-256 fixo, varre o histórico Git incluindo as alterações de merges e publica um relatório SARIF com os valores sensíveis ocultados.
- O índice de pacotes do ESP8266 passou a usar HTTPS, e o script de instalação opcional do `fsevents` continua bloqueado explicitamente no npm.
- As auditorias npm e Cargo encontraram zero vulnerabilidades. O Cargo ainda aponta cinco avisos de manutenção em dependências upstream: `chrono`, `proc-macro-error`, `zbus_names`, `zvariant` e `zvariant_derive`.

### Alterado

- Atualizados Tauri para 2.12.7, `tauri-build`, `tauri-codegen` e `tauri-macros` para 2.7.6, `tauri-runtime` para 2.12.4, `tauri-runtime-wry` para 2.12.5 e `tauri-utils` para 2.10.4.
- Atualizados o CLI do Tauri para 2.12.6, Lucide React para 1.77.0, `tailwind-merge` para 3.7.1 e `@vitest/coverage-v8` para 5.1.1 nos pacotes desktop e compartilhado.

### Corrigido

- Aplicada a correção upstream de compatibilidade com Python na ferramenta de compilação do firmware ESP8266 3.1.2.
- Corrigidos a mensagem de erro para assets ambíguos e os avisos do analisador PowerShell no instalador Windows. O instalador continua exigindo a correspondência exata do SHA-256 antes de executar o asset baixado.
- O CI reutiliza o PSScriptAnalyzer 1.25.0 quando o runner já tem essa versão instalada, evitando reinstalar o módulo enquanto está em uso.

## [1.10.4](https://github.com/bernardopg/ioruba/compare/v1.10.3...v1.10.4) (2026-11-16)

### Alterado
- Plugin serial atualizado para a linha upstream 4.2.2 nos dois lados (Rust `tauri-plugin-serialplugin` e JS `tauri-plugin-serialplugin-api`). O upstream agora repassa as linhas do stream byte a byte, com terminadores, e segura linhas partidas; por isso o patch vendorizado de framing da 3.0.9 foi removido. A API JS usada pelo app não mudou; handshake e frames de um Nano físico foram validados no Linux.
- Backport vendorizado do `tauri-plugin-updater` 2.14.0 substituído pela release upstream 2.14.1, que já traz zip 9 e base64 0.23. Verificação de assinatura e recursos de plataforma inalterados; apenas o backport de segurança do `glib` 0.18.5 continua vendorizado.
- Atualizados Tauri 2.12.6, tauri-build 2.7.5, tauri-plugin-opener 2.7.3, @tauri-apps/api e CLI 2.12.5, zip 9.6.1 e dependências Rust transitivas compatíveis. Sem o plugin serial antigo, OpenSSL/native-tls saem do lockfile.
- Atualizados Zustand 5.1.0, Lucide React 1.73.0, Vite 8.3.8, @vitejs/plugin-react 6.3.0, @tailwindcss/vite 4.3.5 e jsdom 31.0.1.
- Node.js 26.13.1, npm 12.2.2, piso do Rust 1.100.0, Arduino CLI 1.6.0, cargo-audit 0.23.0 e Action do TruffleHog 3.99.9.
- `cargo audit` agora reporta 0 vulnerabilidades e 4 avisos `unmaintained` permitidos (antes 6).

## [1.10.3](https://github.com/bernardopg/ioruba/compare/v1.10.2...v1.10.3) (2026-11-10)

### Alterado
- jsdom atualizado de 30.1.3 para 31.0.0 nos testes do desktop.
- Atualizados Vite 8.3.6, @vitejs/plugin-react 6.2.1, @tailwindcss/vite 4.3.4, Vitest e @vitest/coverage-v8 5.1.0, Lucide React 1.70.0, @tauri-apps/plugin-updater 2.14.1 e @types/node 26.6.6.
- Dependências Rust atualizadas: zip 9.4.1, flate2 1.1.11, log 0.4.35, tauri-plugin-dialog 2.8.4 e tauri-plugin-single-instance 2.5.5.
- Actions do CodeQL 4.39.3, action-gh-release 3.0.4 e TruffleHog 3.99.8 atualizadas.

## [1.10.2](https://github.com/bernardopg/ioruba/compare/v1.10.1...v1.10.2) (2026-10-26)

### Alterado
- Dependência base64 do updater vendorizado atualizada de 0.22.1 para 0.23.1 nos dois manifestos e no lockfile da aplicação, preservando a verificação de assinaturas e o backport de segurança zip 9.

### Testes
- Adicionada cobertura para texto de assinatura com padding, Base64 malformado e UTF-8 inválido; testes do updater também executados no Linux no CI, além de Windows/macOS.

## [1.10.1](https://github.com/bernardopg/ioruba/compare/v1.10.0...v1.10.1) (2026-10-26)

### Alterado
- Node.js 26.12.1 e npm 12.2.1 sincronizados nas ferramentas locais e workflows.
- Vite, Zustand, Lucide, Tauri CLI, Tauri Rust/build e dependências transitivas atualizados; patches locais de segurança e framing serial preservados.
- Actions rust-cache, CodeQL e TruffleHog atualizadas, mantendo pins por SHA.
- Detalhes de validação no [relatório de atualização](../../../maintenance/dependency-update-2026-10-26.md).

### Corrigido
- Login automático do AppImage AUR usa o launcher estável, repara entradas antigas habilitadas e preserva preferências desativadas.

## [1.10.0](https://github.com/bernardopg/ioruba/compare/v1.9.6...v1.10.0) (2026-10-20)

### Adicionado
- Testes nativos Linux para IPC/WebKit real, áudio isolado, Nano, responsividade,
  teclado/foco, temas, bandeja, login e seletores GTK.
- Testes do sketch de firmware e regressões de persistência, updater e mixer.

### Alterado
- Mixer como tela inicial, canais com níveis aplicados e edição direta dos
  destinos, navegação compacta desde 640 × 600 e Home operacional.
- Temas cobre/teal, tipografia, contraste, movimento reduzido e estados/destinos
  traduzidos em português, inglês e espanhol.
- Dependências JavaScript/Rust, plugin serial vendorizado 3.0.9 com patch de
  framing preservado, Node 26.12.0/npm 12.2.0, actions e imagens de CI atualizados.

### Corrigido
- Backport local da correção upstream do updater para zip 9 elimina
  RUSTSEC-2026-0367/0368/0369 sem alterar a verificação obrigatória de assinatura.
- Demo agora acumula estatísticas e permite exportação JSON/CSV.
- Níveis respeitam valor aplicado, inversão e resolução ADC; sem primeira leitura,
  os canais indicam espera em vez de volume incorreto.
- Firmware 0.6.3 configura a resolução real do ADC em ESP32/RP2040; protocolo 2.

### Validação de release
- Os três avisos do zip no updater Windows foram resolvidos pelo backport
  local documentado; CI Windows e validação do update publicado ainda são necessários.
- Consulte as [notas de preparação](../../../maintenance/release-preparation-2026-10-20.md)
  para evidências e pendências. O pacote instalado e o firmware do Nano não foram
  substituídos; atualizações publicadas e uma nova sessão gráfica ainda exigem teste.


## [1.9.4](https://github.com/bernardopg/ioruba/compare/v1.9.3...v1.9.4) (2026-09-22)

### Alterado

- Atualizadas as dependências JavaScript dentro das faixas declaradas e as dependências Rust compatíveis no `Cargo.lock`, incluindo Tauri 2.11.6, `tauri-plugin-single-instance` 2.4.5, `tauri-plugin-updater` 2.12.0 e `lucide-react` 1.47.0. A auditoria npm não encontrou vulnerabilidades.
- Atualizada a GitHub CodeQL Action para v4.38.1.
- O pacote AUR `-bin` passa a baixar o script de compatibilidade com nome versionado, evitando colisões de cache entre releases; o nome instalado do wrapper permanece estável.

## [1.8.2](https://github.com/bernardopg/ioruba/compare/v1.8.1...v1.8.2) (2026-08-13)

### Segurança

- Atualizado `event-listener` transitivo de 5.4.1 para 5.4.2, corrigindo RUSTSEC-2026-0221. O CI agora executa auditorias npm e RustSec.
- Instaladores one-line passam a falhar fechados sem `SHA256SUMS.txt`, entrada exata ou asset de arquitetura não ambíguo.
- Bootstrap do Arduino CLI verifica SHA-256 fixo e repete downloads transitórios; checksums/provenance passam a exigir todos os assets desktop e firmware, incluindo `.bin`, `.elf` e `.eep`.
- Releases Windows públicas passam a exigir certificado Authenticode em vez de publicar instaladores sem assinatura silenciosamente.

## [1.8.1](https://github.com/bernardopg/ioruba/compare/v1.8.0...v1.8.1) (2026-08-12)

### Corrigido

- O `PKGBUILD` do AUR gerado para `ioruba-desktop` agora define `options=('!lto' '!debug')`. O `makepkg.conf` padrão do Arch habilita LTO e injeta `-flto=auto` no `CFLAGS`, então o crate `cc` compilava os fontes C e assembly do crate `ring` como bitcode GIMPLE em vez de objetos ELF nativos; o link final, feito pelo `rust-lld`, falhava com `undefined symbol: ring_core_0_17_14__*` e ninguém conseguia instalar a v1.8.0 a partir do fonte. O linker era pista falsa — só remover o `-flto` resolve. O `PKGBUILD` também recuperou as entradas `provides`/`conflicts`/`replaces` que a v1.8.0 perdeu, de modo que não coexiste mais silenciosamente com `ioruba-desktop-bin`.

## [1.8.0](https://github.com/bernardopg/ioruba/compare/v1.7.1...v1.8.0) (2026-08-10)

### Adicionado

- O app agora oferece updates in-app assinados. Tauri verifica a assinatura destacada contra uma chave pública embutida antes de baixar, instalar e reiniciar; releases falham fechados se faltar a chave de assinatura ou uma assinatura de plataforma. Um único job pós-matriz monta o `latest.json`, evitando que jobs concorrentes sobrescrevam-o com dados incompletos de plataforma.
- Workflows de release agora geram manifests verificados de Homebrew cask, Scoop e winget a partir dos assets publicados e de `SHA256SUMS.txt`. Os manifests Homebrew e Scoop também são commitados automaticamente no tap/bucket do projeto por deploy keys distintas; winget continua anexado para a revisão externa da Microsoft. Seus checksums nunca são copiados à mão.

### Mudanças

- O gráfico de telemetria não depende mais do `recharts`. É desenhado por um componente SVG pequeno com a mesma curva monotone, grid, eixos e tooltip. O payload de boot cai de 878,45 kB para 535,15 kB raw (252,14 kB para 154,49 kB gzip, -39%): o `lazy` que deveria manter o `recharts` fora da inicialização nunca funcionou, porque o `manualChunks` colocava o próprio entry do React no mesmo chunk e o Vite fazia preload dele no `index.html`.
- O backend de áudio do Windows agora roda numa thread dedicada, dona do apartment COM e do handle da saída padrão, em vez de reconstruir toda a pilha COM a cada escrita de volume. O backend do macOS cacheia o device resolvido junto com os elementos que aceitam escrita de volume, em vez de re-sondar a cada escrita. Ambos usam a janela de 250 ms que o Linux já tinha.

### Corrigido

- O instalador one-line multiplataforma não faz mais fallback de um pacote arm64 indisponível para um pacote arbitrário de outra arquitetura. Agora nomeia o artefato pedido e lista os assets da release; a seleção de arquitetura é exercitada por testes com fixtures no CI.
- As notificações retidas passam a ter teto de 100. A lista deduplicava por id mas nunca aparava, então nada além da cadência de seis horas da checagem de release a mantinha limitada numa sessão deixada aberta por dias.
- O job de release `Publish to AUR` agora repete cada chamada de rede ao AUR com backoff em vez de derrubar o job no primeiro erro. O AUR entra em manutenção sem aviso, e foi isso que deixou `ioruba-desktop`/`ioruba-desktop-bin` sem atualizar no release da v1.7.1.

## [1.7.1](https://github.com/bernardopg/ioruba/compare/v1.7.0...v1.7.1) (2026-08-10)

### Mudanças

- `lucide-react` atualizado para 1.31.0, `vite` para 8.2.1 e `@types/node` para 26.2.0.
- Grupo de GitHub Actions atualizado: `Swatinem/rust-cache` para 2.9.2, `github/codeql-action/{init,analyze}` para 4.37.6 e `actions/attest-build-provenance` para 4.2.2.

### Corrigido

- O link de comparação `[Unreleased]` no fim deste arquivo apontava para `v1.5.2`, três releases atrás da baseline real.

## [1.7.0](https://github.com/bernardopg/ioruba/compare/v1.6.3...v1.7.0) (2026-08-03)

### Adicionado

- Bindings de controle (botoes, encoders) agora aceitam um `target` opcional (`AudioTarget`) que direciona uma acao de `mute` a um sink, source ou aplicacao especifica em vez da saida padrao. Sem target, mantem o comportamento anterior (toggle da saida padrao). Linux usa as mesmas regras de correspondencia de nome dos targets de volume do knob (aliases `default_output`/`default_microphone`, substring case-insensitive); Windows aceita `master` ou sem target e rejeita targets especificos com `supported: false`.

- Editor visual de bindings de controle em **Configuracoes › Editor de perfil › Botoes e encoders**: adiciona e remove botoes e encoders, alterna entre os dois tipos de entrada e escolhe o alvo do mute a partir do inventario de audio da sessao, sem passar pelo JSON avancado.

### Mudanças

- `target` agora so e aceito com `action: "mute"`. `next`/`prev` atuam sobre o player MPRIS, entao um alvo ali nunca teria efeito: o editor de perfis reporta erro de validacao e a validacao do estado persistido descarta o binding.
- O diálogo de changelog no app não lista mais a seção `Unreleased`: ela descreve trabalho que não está no binário em execução.

## [1.6.3](https://github.com/bernardopg/ioruba/compare/v1.6.2...v1.6.3) (2026-07-29)

### Mudanças

- Atualizado `react` e `react-dom` para 19.2.8.
- Atualizadas dependências de frontend: `lucide-react` para 1.27.0, `recharts` para 3.10.1, `@radix-ui/react-switch` para 1.3.7, `@radix-ui/react-tabs` para 1.1.21, e `@vitejs/plugin-react` para 6.0.4.
- Atualizado o ferramental de testes atravessando versões maiores: `jsdom` para 30.0.1 e `jest-axe` para 11.0.0 (`axe-core` 4.12.1).
- Atualizado `@types/node` para 26.1.2.
- Atualizadas as GitHub Actions fixadas: `actions/checkout` para v7.0.1, `github/codeql-action` (`init` e `analyze`) para v4.37.3, e `trufflesecurity/trufflehog` para v3.96.0.

### Documentação

- Registrado que `npm run rust:audit` só é alcançável via `npm run release:check` e não está ligado a nenhum workflow do GitHub, e que a duplicação do `axe-core` restrita a dependências de desenvolvimento é mantida de propósito.

## [1.6.2](https://github.com/bernardopg/ioruba/compare/v1.6.1...v1.6.2) (2026-07-20)

### Mudancas

- Atualizado `tauri-plugin-serialplugin` (Rust e JS/TS) para 3.0.1, `tauri-plugin-dialog` para 2.7.2, e `tauri-plugin-single-instance` para 2.4.3.
- Atualizado `serde` para 1.0.229, `serde_json` para 1.0.151, e `thiserror` para 2.0.19.
- Atualizadas dependencias do frontend: `vite` para 8.1.5, `@tailwindcss/vite` para 4.3.3, `lucide-react` para 1.25.0, `@radix-ui/react-switch` para 1.3.4, `@radix-ui/react-tabs` para 1.1.18, e os pacotes de fonte `@fontsource/instrument-sans`/`@fontsource/space-grotesk` para 5.3.0.
- Atualizadas GitHub Actions fixadas: `actions/setup-node` para v7.0.0, `github/codeql-action` para v4.37.1, e `softprops/action-gh-release` para v3.0.2.

## [1.6.1](https://github.com/bernardopg/ioruba/compare/v1.6.0...v1.6.1) (2026-07-15)

### Mudancas

- Migrado para o `tauri-plugin-serialplugin` v3 (API Rust e JS/TS). Auto-reconexao e o stream de leitura serial agora sao gerenciados nativamente pelo plugin (`watch()`/`WatchHandle.unwatch()` substitui o antigo trio `listen()`/`startListening()`/`cancelListen()`), em vez de serem coordenados manualmente em `use-serial-runtime.ts`.
- Atualizado TypeScript para 7.0.2.

### Corrigido

- Contornado um bug de empacotamento no `tauri-plugin-serialplugin-api@3.0.0`, cuja condicao de export `"development"` apontava para um arquivo-fonte que o pacote npm nunca publica, quebrando a resolucao de modulos em dev local e nos testes.

## [1.6.0](https://github.com/bernardopg/ioruba/compare/v1.5.3...v1.6.0) (2026-07-10)

### Funcionalidades

- Adicionado pill flutuante de status do runtime, que informa a versao exata do binario em execucao, estado do dispositivo, porta serial ativa, backend de audio e ultimo frame serial, sem colidir com o toast de atualizacao instalada.
- Adicionadas acoes compactas no header para changelog embutido, notificacoes e configuracoes do app. O shell reutilizavel de dialog nativo oferece focus trap modal, fechamento por Escape/backdrop e restauracao de foco.
- Adicionadas notificacoes opt-in de releases do GitHub com checagem a cada seis horas, comparacao de versao semantica, estado de nao lida, deduplicacao, preferencias persistidas e acesso direto as paginas da release e do repositorio.
- Adicionado dialog centralizado de configuracoes do app para idioma e tema do perfil ativo, notificacoes de release, inicializacao com o sistema, versao em execucao e acesso ao changelog. Todo o novo chrome da interface foi traduzido para ingles e espanhol.

### Mudancas

- Simplificada a sidebar desktop para marca compacta, saude da conexao e navegacao com icone e label. Telemetria de porta, backend e serial agora vive no pill de status, e o ribbon superior mantem apenas o contexto de sessao e perfil ativo.

### Seguranca

- Links externos agora usam `tauri-plugin-opener` com escopo de capability restrito a `https://github.com/bernardopg/ioruba*`; a CSP adiciona somente `https://api.github.com` para as checagens de release.

## [1.5.3](https://github.com/bernardopg/ioruba/compare/v1.5.2...v1.5.3) (2026-07-09)

### Corrigido

- Corrigido segfault do WebKitWebProcess ao esconder a janela para o tray depois que o binario do Ioruba foi trocado em disco (ex.: upgrade de pacote do sistema) enquanto o processo antigo ainda estava rodando. O app agora tira um snapshot do proprio executavel no boot e, quando o binario foi trocado, fechar a janela ou reabri-la pelo tray dispara um restart limpo em vez de esconder/reconstruir o webview contra os assets trocados. O frontend mostra um toast dispensavel de "Atualizacao instalada" (traduzido para en/es) com acao "Reiniciar agora".

## [1.5.2](https://github.com/bernardopg/ioruba/compare/v1.5.1...v1.5.2) (2026-07-09)

### Corrigido

- Perfis persistidos salvos antes do bump de baud rate do firmware (0.4.x -> 0.5.x, 9600 -> 115200) agora se autocorrigem para 115200 ao carregar, em vez de ficar preso em loop permanente de retry de handshake.
- Firmware (0.6.1): builds ESP8266/ESP32 agora desligam o radio WiFi no `setup()` (este sketch e serial-only e nunca usa WiFi). O radio ligado por padrao injetava ruido mensuravel no ADC, notavel principalmente como jitter ao tocar no cursor do potenciometro.

## [1.5.1](https://github.com/bernardopg/ioruba/compare/v1.5.0...v1.5.1) (2026-07-09)

### Seguranca

- Adicionado um workflow dedicado de varredura de segredos com jobs fixados de Gitleaks e TruffleHog em pushes, pull requests, agendamento semanal e disparo manual.
- Adicionados scripts locais de varredura de segredos e um gate `release:check`, para a validacao de release cobrir Gitleaks, TruffleHog, audit Rust, matriz de firmware, lint de scripts, testes, build e geracao da documentacao.
- Atualizadas dependencias Rust transitivas `plist` para 1.10.0, `quick-xml` para 0.41.0 e `anyhow` para 1.0.103, limpando as vulnerabilidades acionaveis do `cargo audit` e mantendo apenas os avisos informativos conhecidos da stack GTK3/Tauri.

### Mudancas

- Removidos metadados `.serena` rastreados e ampliadas as regras de ignore para manter estado local de agentes/ferramentas fora dos releases.

## [1.5.0](https://github.com/bernardopg/ioruba/compare/v1.4.0...v1.5.0) (2026-07-09)

### Funcionalidades

- Suporte de firmware para ESP8266 (NodeMCU e placas compativeis): deteccao de placa, ramos `ANALOG_PINS`/`MCU_NAME`, e o override existente `IORUBA_NUM_KNOBS` em compile-time cobre seu unico pino analogico exposto (A0). Validado numa NodeMCU V3 fisica (CH340) — veja `docs/guides/hardware-setup.md` para a flag de build-property necessaria e o job de CI.
- Comando serial `RAW ON`/`RAW OFF`: um modo opt-in em que o frame periodico carrega leituras de ADC nao filtradas e com oversampling (prefixo `RAW`) em vez do frame calibrado `n|n|n`, para um futuro wizard de calibracao com captura ao vivo. Desabilitado por padrao para nao mudar o formato do frame em hosts existentes.
- Oversampling do ADC: cada leitura de knob agora tira a media de 4 amostras consecutivas de `analogRead()`, reduzindo o ruido de amostra unica em todas as placas.
- Encoders agora usam interrupcao por mudanca de pino nas placas que suportam `attachInterrupt` nos dois pinos de quadratura (ESP32/ESP8266/RP2040), em vez de serem lidos so uma vez por iteracao do loop — um `Serial.print` bloqueante (handshake, modo RAW) nao pode mais causar perda de passo de quadratura. Placas AVR (Nano/Uno/Mega/Leonardo/Micro), cujos pinos fixos de encoder nao suportam interrupcao, mantem o comportamento de polling anterior inalterado.

### Correcoes

- A conexao serial nao fica mais "surda" apos um ciclo desconectar/conectar nem apos aplicar a calibracao de um knob. O `close()` do plugin serial apenas pausa o gerenciador de auto-reconexao mantendo-o habilitado; o evento de desconexao emitido pelo proprio close re-armava o loop e uma porta "zumbi" reabria em segundo plano segundos depois, roubando a thread de leitura da conexao seguinte (status mostrava conectado sem nenhum frame chegar, e os knobs paravam de controlar o audio ate reiniciar o app). O runtime agora desabilita explicitamente a auto-reconexao antes de fechar, toma a referencia da porta de forma atomica para teardowns concorrentes nao fecharem duas vezes e serializa as operacoes de abrir/fechar numa fila — eliminando as corridas `Serial port open/close already in progress` visiveis no watch log.
- Configuracoes de calibracao enviadas pelo comando serial `CONFIG` nao sao mais perdidas silenciosamente no proximo reset/ciclo de energia em placas ESP32/RP2040/ESP8266. A EEPROM emulada em flash dessas placas exige um `EEPROM.begin(size)` explicito antes do uso e `EEPROM.commit()` apos o `put()` para persistir de fato — os dois estavam faltando, entao a escrita so alcancava a RAM. Validado numa ESP8266 NodeMCU fisica (config sobrevive a um reset). Placas AVR nao eram afetadas (EEPROM real, enderecavel por byte).

### Mudancas

- Abrir o app com uma instancia ja em execucao (clique no launcher, entrada `.desktop`, autostart duplicado) agora traz a janela existente de volta do tray em vez de criar um segundo processo (`tauri-plugin-single-instance`).
- O icone do tray agora tem tooltip "Ioruba".
- Os pacotes AUR instalam a entrada desktop como `io.ioruba.desktop.desktop` com `StartupWMClass=io.ioruba.desktop`, casando com o `app_id` Wayland/`WM_CLASS` X11 definido por `enableGTKAppId` — corrigindo a associacao janela-icone no Hyprland, taskbars do waybar e docks (antes `ioruba.desktop` com `StartupWMClass=Ioruba` nunca casava).
- Baud rate padrao do firmware serial elevado de 9600 para 115200 (constante do firmware e o default `profile.serial.baudRate` do host). O campo continua livremente configuravel por perfil para placas/cabos que precisem de uma taxa menor.

## [1.4.0](https://github.com/bernardopg/ioruba/compare/v1.3.2...v1.4.0) (2026-07-08)

### Funcionalidades

- A interface agora esta disponivel em espanhol (`es`), alem de portugues (Brasil) e ingles. A camada de traducao foi reestruturada em mapas por idioma (`TEXT_MAP_EN`/`TEXT_MAP_ES` registrados em `LANGUAGE_TEXT_MAPS`), a uniao `UiLanguage` e sua validacao foram estendidas de ponta a ponta (a normalizacao do shared e o editor JSON de perfil caem para `pt-BR` em valores desconhecidos) e o seletor de idioma do editor de perfis oferece a nova opcao. O guia de traducao documenta como adicionar mais idiomas.
- Auditoria de acessibilidade do dashboard (Scrum 18): a navegacao lateral agora implementa o padrao completo de teclado de tabs do WAI-ARIA — setas movem a selecao com foco itinerante, Home/End pulam para as extremidades; antes os tabs inativos carregavam `tabindex="-1"` sem handler de tecla, ficando inalcancaveis por teclado. O wizard de calibracao gerencia o foco em todo o ciclo (o foco entra no painel da sessao ao iniciar e volta ao botao do knob de origem ao encerrar), anuncia mudancas de passo por live region educada e expoe a validacao de faixa curta como alerta assertivo.

### Alterado

- Polimento para tecnologias assistivas em todos os paineis: os botoes de filtro do watch log expoem `aria-pressed`, as tabelas de hardware e de estatisticas de sessao marcam os cabecalhos com `scope="col"`, o grafico de telemetria e exposto como imagem nomeada (`role="img"`) em vez de vazar o SVG cru para leitores de tela e o textarea do editor JSON avancado ganhou nome acessivel. A cobertura automatizada com axe agora abrange todos os paineis do dashboard (HardwarePanel, CalibrationWizard, SessionStatsPanel, WatchLogPanel, OverviewSignalPanel e as tres views do ProfileWorkbench).

### Corrigido

- Um typo na classe do resumo de resultado do painel de knob (`wrap-break-wordword`) que impedia a quebra de textos longos.

## [1.3.2](https://github.com/bernardopg/ioruba/compare/v1.3.1...v1.3.2) (2026-07-08)

### Funcionalidades

- Novo wizard de calibracao de knobs na secao Hardware: fluxo guiado min -> max -> revisao por knob que rastreia o extremo observado nas leituras seriais ao vivo (mais robusto que captura instantanea), valida a faixa capturada e grava `minRaw`/`maxRaw` no perfil ativo. O runtime serial ja envia o comando `CONFIG` sempre que o perfil diverge do firmware, entao aplicar o resultado do wizard sincroniza o hardware sem passo extra.

### Corrigido

- Os writes de volume agora usam throttle (leading + trailing) em vez de debounce enquanto o knob se move. O debounce puro anterior reiniciava o timer a cada frame serial, entao com transicoes suaves habilitadas o backend de audio so era invocado quando o knob parava; movimento rapido agora aplica o primeiro lote imediatamente e coalesce a rajada em no maximo uma chamada de backend por janela de transicao do perfil (minimo 40 ms), sempre com o valor mais recente por slider.
- O workflow de release nao desperdica mais tempo de runner com tags inexistentes. Dispatches manuais (`workflow_dispatch`) aceitavam qualquer input `release_tag` — um typo como `v1.4.0` para uma tag nunca criada fazia todos os jobs de bundle (Linux, Windows, macOS ×2, firmware, Arch) falharem no passo de `checkout` em paralelo, queimando ate ~10 minutos de runner por plataforma. Um novo job `validate-tag` roda primeiro: rejeita tags malformadas ou inexistentes em segundos e corta o pipeline inteiro antes de qualquer build.
- Os jobs de publicacao e atestacao da release nao rodam mais quando builds anteriores falham. Os jobs `arch-pkgbuild`, `attest-and-checksum` e `aur-publish` eram gateados em `!= 'cancelled'`, que avalia como verdadeiro em falha — um bundle quebrado ainda podia produzir metadados de PKGBUILD, gerar atestacoes de proveniencia para uma release incompleta ou publicar no AUR. Agora exigem `== 'success'`, entao uma release parcial nunca chega a distribuicao.

### Alterado

- Os helpers duplicados dos backends de audio (`describe_target`, `summarize_slider_outcome`, `volume_percent`) e todo o loop de apply master-only compartilhado pelos backends Windows e macOS foram extraidos para `audio/common.rs`. Os backends de plataforma agora fornecem apenas uma closure `set_master_volume`, as strings de outcome sao parametrizadas pelo nome da plataforma e a logica compartilhada de batch/resumo ganhou testes unitarios independentes de host que rodam em toda plataforma do CI (antes `windows.rs`/`macos.rs` nao tinham teste nenhum). Sem mudanca de comportamento.
- O pipeline de release agora valida a tag antes de disparar o gate completo do CI (`typecheck`, testes shared/desktop, matriz de firmware, smoke de audio nativo em Windows/macOS), entao uma tag ruim falha rapido em vez de consumir todo o orcamento de CI multiplataforma.

## [1.3.1](https://github.com/bernardopg/ioruba/compare/v1.3.0...v1.3.1) (2026-06-25)

### Corrigido

- Os cartoes de metrica do painel Home agora se ajustam de forma responsiva e nao comprimem mais os icones quando o texto do valor e longo. O estilo das metricas saiu de utilitarios Tailwind inline para classes CSS dedicadas (`.metric-card` / `.metric-body` / `.metric-icon` / `.metric-copy`), a grade de metricas usa colunas `auto-fit` e os cantos do painel de hardware foram alinhados em `rounded-2xl`.

### Alterado

- Builds de CI e release agora fixam o runner macOS em `macos-15` em vez do label flutuante `macos-latest`, que migra para o macOS 26 a partir de 2026-06-15 (actions/runner-images#14167). Os builds de release ficam reproduziveis, e as condicoes de bundle/assinatura/notarizacao foram desacopladas do label exato (`startsWith(matrix.platform, 'macos')`) para que a versao fixada possa ser atualizada sem mexer em cada gate.

## [1.3.0](https://github.com/bernardopg/ioruba/compare/v1.2.3...v1.3.0) (2026-06-22)

### Corrigido

- Os logs de frame serial no watch log agora sao limitados a no maximo um por segundo. O firmware emite frames continuamente e o buffer serial acumulado e drenado em rajada ao conectar, o que antes inundava o watch log com centenas de entradas identicas `Frame serial recebido` / `Slideres elegiveis para aplicacao` em poucos milissegundos. A aplicacao de audio nao e afetada — so o logging e amostrado.
- O handshake do firmware agora e re-solicitado (ate 5 vezes, a cada 2 s) enquanto nenhum handshake for recebido. O `HELLO?` inicial podia se perder no auto-reset por DTR / ruido de boot do bootloader, deixando o app preso em "Aguardando handshake" mesmo com frames chegando normalmente.

### Alterado

- O workflow de release agora exige o workflow de CI completo (reusado via `workflow_call`) como pre-requisito de todo job de build e publicacao, incluindo o `native-audio-smoke` Windows/macOS. Isso impede que uma tag vire release com um build de plataforma quebrado — a causa do hotfix v1.2.2 -> v1.2.3, onde o erro de compilacao Windows so foi detectado pelo CI depois da tag
- O corpo do GitHub Release agora e a secao correspondente do `CHANGELOG.md`, extraida de forma deterministica e publicada literalmente (com rodape de verificacao de download)
- Removido o teste host duplicado do parser de firmware do pipeline de release; o job `firmware-host` do CI ja o roda via `ci-gate`, entao o job de release so constroi e publica o artefato

### Removido

- Removida a geracao automatica de changelog por IA do pipeline de release (job `prepare-release-notes`: GitHub Copilot CLI com fallback Codex que commitava e dava push de um `CHANGELOG.md` gerado de volta na `main` no meio do release). As notas de release agora sao escritas e revisadas a mao no `CHANGELOG.md` — sem conteudo gerado por maquina, sem escrita na `main` durante o release e sem `COPILOT_PAT` / `OPENAI_API_KEY` no caminho de release
- Removido o prototipo Python/GTK arquivado em `legacy/` e o material de planejamento em `docs/migration/`, junto de toda referencia ao diretorio legacy nos docs da raiz, no espelho PT-BR e no docs-site. A compatibilidade com o formato de pacote legacy `P1:512` (uma feature viva do protocolo) nao e afetada.

### Adicionado

- A latencia de aplicacao knob->audio agora e instrumentada: cada lote aplicado e cronometrado e um `warning` vai ao watch log quando passa do orcamento (80 ms), com o tempo decorrido e a contagem de alvos — expondo chamadas lentas de `pactl`/backend sem inundar o log (Scrum 13)
- Exportacao das estatisticas de telemetria da sessao para arquivo em JSON ou CSV (Scrum 16): botoes no painel de estatisticas salvam um resumo por knob (amostras, min/media/max/ultima %) via dialog, reusando o fluxo de export existente. Formatters puros `sessionStatsToJson`/`sessionStatsToCsv` no `@ioruba/shared` e comando Tauri `export_session_stats`
- Indicador de saude da conexao sempre visivel no sidebar (Scrum 18): dot colorido + label e leitura de frescura do sinal (tempo desde o ultimo frame, atualizada a cada segundo) como proxy de latencia, alinhado ao `.impeccable.md`
- Configuracoes divididas em tres entradas de sidebar — Perfis, Editor e Avancado — cada uma em tela cheia
- Navegacao redesenhada: sidebar organizado em grupos rotulados (Operacao / Monitoramento / Ajustes) com secoes mais granulares; Canais (knobs ao vivo) separado do painel de controle e nova secao Hardware
- Novo `HardwarePanel` mostra o handshake do firmware ponta a ponta (placa, MCU, resolucao do ADC, protocolo, knobs e calibracao por knob)
- Os toolchains de ESP32 e RP2040/Pico agora sao compilados no CI (Scrum 11): um job dedicado `firmware-arch` instala cada core de 12-bit e compila o firmware, validando o caminho `adcBits=12` ponta a ponta em toolchains reais
- Tabelas de pinos analogicos por placa (Scrum 11): o firmware nao fixa mais `{A0, A1, A2}`. Os pinos sao escolhidos em compile-time por placa (Nano A0..A7, Uno A0..A5, Mega2560 A0..A15, Leonardo/Micro A0..A11, ESP32 ADC1, RP2040/Pico A0..A2) e os primeiros `IORUBA_NUM_KNOBS` sao usados. Habilita **>6 knobs no Mega** (ate 16); um `static_assert` rejeita uma contagem de knobs acima dos canais analogicos da placa
- O CI compila o firmware numa matriz de FQBN (Nano, Uno, Mega2560, Leonardo, Micro); um job de host dedicado roda os testes do parser CONFIG nas configuracoes padrao (3 knobs / 10-bit) e ampla (8 knobs / 12-bit). `npm run firmware:compile:matrix` e `npm run firmware:test:wide` reproduzem isso localmente
- Matriz de placas suportadas (MCU, bits do ADC, canais, max knobs, ordem de pinos) documentada em `docs/guides/hardware-setup.md`
- Resolucao de ADC generica entre placas (pilar do Scrum 11). O handshake do firmware reporta `mcu=` e `adcBits=` (campos aditivos do protocolo v2; hosts antigos ignoram) e o `@ioruba/shared` normaliza as leituras brutas pelo `adcBits` ativo em vez do `1023` fixo de 10-bit. Placas de 12-bit (ESP32, RP2040/Pico -> `0..4095`) agora mapeiam para a porcentagem correta
- O firmware deriva `ADC_MAX` de `IORUBA_ADC_BITS` (auto 12 em ESP32/RP2040, 10 em AVR; sobrescrevivel por define) e reporta o nome do MCU detectado
- O painel de visao geral do desktop mostra um bloco de Hardware com placa, MCU, profundidade de bits do ADC e versao do protocolo

### Corrigido

- A constante `BOARD_NAME` do firmware foi renomeada para `IORUBA_BOARD_NAME` para evitar colisao com a macro `BOARD_NAME` definida pelo core arduino-pico (RP2040), que quebrava os builds de RP2040

### Alterado

- Funcoes de mixer/runtime do `@ioruba/shared` recebem um argumento `adcMax` opcional (10-bit por padrao, compativel com o anterior); o parser de frame serial aceita valores brutos ate 16-bit, deixando a normalizacao por placa para o runtime via `adcBits`

## [0.6.1](https://github.com/bernardopg/ioruba/compare/v0.6.0...v0.6.1) (2026-04-20)

### Alterado

- separacao do fluxo de release do desktop para que o upload do AppImage rode em um job proprio, isolado dos demais instaladores
- adicao de uma protecao de timeout aos jobs de bundle do desktop para evitar travamentos indefinidos na publicacao do release

### Correcao de bugs

- impedir que o passo de publicacao do AppImage bloqueie os assets de release de deb/rpm/Windows/macOS

## [0.6.0](https://github.com/bernardopg/ioruba/compare/v0.5.0...v0.6.0) (2026-04-20)

### Alterado

- modernizacao do site de docs, da navegacao e do fluxo de geracao de paginas para o GitHub Pages
- atualizacao do conjunto de documentacao em portugues para alinhar com a migracao para GitHub e as mudancas do README
- cobertura do Dependabot estendida para a superficie de docs e workflows
- atualizacao das dependencias de TypeScript, Vitest e GitHub Actions apos a resolucao do Dependabot

### Recursos

- adicao de tradutores PT-BR em toda a documentacao raiz, guias, notas de migracao e materiais de suporte
- adicao de um script de compatibilidade do AppImage e atualizacao do launcher desktop e do fluxo de release

### Correcao de bugs

- liberacao do workflow de smoke do repositorio para incluir o diretorio scripts
- estabilizacao do uso de GitHub Actions nos workflows de CI, CodeQL e Pages

## [0.4.0](https://github.com/bernardopg/ioruba/compare/v0.3.0...v0.4.0) (2026-04-19)

### Alterado

- atualizacao da documentacao do repositorio para refletir a stack desktop Tauri ativa, suporte Linux-first de audio e fluxo atual de hardware
- adicao do diagrama de circuito Arduino Nano Type-C e atualizacao dos docs de Nano, hardware, testes e release para o novo handshake de firmware e fluxo de smoke test Arch

### Recursos

- persistencia de calibracao de knobs e tuning de firmware em EEPROM
- adicao de comportamento de tray/background e suporte de iniciar com o login no Linux
- exposicao de thresholds, deadzone, smoothing e calibracao por knob no profile workbench desktop
- expansao do handshake serial para reportar configuracao do controlador com protocolo v2

### Correcao de bugs

- fixacao dos workflows de release e CI nas versoes atuais de GitHub Actions
- preservacao de pacotes legados P1:512 enquanto adiciona suporte de configuracao do controlador no parser serial
- alinhamento dos metadados de packaging desktop Linux com requisitos de tray e indicator

### Seguranca

- atualizacao do vite de 7.3.1 para 7.3.2 na toolchain desktop
- resolucao dos advisories GHSA-p9ff-h696-f583, GHSA-v2wj-q39q-566r e GHSA-4w7w-66w2-5vf9 no GitHub/Dependabot
- confirmacao de 0 vulnerabilidades abertas no npm audit apos o upgrade
- documentacao de que os findings restantes no Rust audit sao avisos upstream/transitivos da stack Linux atual Tauri + GTK3, sem nova vulnerabilidade introduzida no projeto

## [0.3.0](https://github.com/bernardopg/ioruba/compare/v0.2.3...v0.3.0) (2026-03-20)

### Recursos

- atualizacao da UI desktop de control deck e do fluxo live watch
- persistencia de logs de watch e melhoria dos diagnosticos de runtime serial

### Correcao de bugs

- estabilizacao das sessoes seriais Arduino durante periodos ociosos e descoberta de porta
- backport do fix Linux glib para GHSA-wrw7-89jp-8q8g

## [0.2.3](https://github.com/bernardopg/ioruba/compare/v0.2.2...v0.2.3) (2026-03-19)

### Correcao de bugs

- preservacao de permissoes dos artefatos de release em docker ([2815390](https://github.com/bernardopg/ioruba/commit/28153905da65343efa4a78954a008b0e30ca1679))

## [0.2.2](https://github.com/bernardopg/ioruba/compare/v0.2.1...v0.2.2) (2026-03-19)

### Correcao de bugs

- envio de artefatos de release instalaveis ([d474351](https://github.com/bernardopg/ioruba/commit/d4743513bd184fd63e14e3679cc09bf569d4357c))

## [0.2.1](https://github.com/bernardopg/ioruba/compare/v0.2.0...v0.2.1) (2026-03-19)

### Correcao de bugs

- passagem de nome da tag ao enviar assets de release manual ([08b7291](https://github.com/bernardopg/ioruba/commit/08b72914c1dd1d66d9fdbaf7c26c841f203e009a))
- suporte a execucoes encadeadas e manuais de artefatos de release ([42e42f8](https://github.com/bernardopg/ioruba/commit/42e42f8249eb56c182589337db2c82d8b97fb82f))

## [0.2.0](https://github.com/bernardopg/ioruba/compare/v0.1.0...v0.2.0) (2026-03-19)

### Recursos

- adicao de suporte a Arduino Nano com 3 potenciometros ([d04715b](https://github.com/bernardopg/ioruba/commit/d04715ba07441f23e29146bf434465604627f250))
- implementacao de comunicacao serial com Arduino ([2739438](https://github.com/bernardopg/ioruba/commit/2739438ee62e16fb263fe6bf02de5894dccbfc6c))
- melhoria dos docs de runtime e superficie de release ([66138ba](https://github.com/bernardopg/ioruba/commit/66138baaeaee40310fa33b79d33b335ba5abeb72))
- atualizacao do app controlador Nano e docs ([89d854d](https://github.com/bernardopg/ioruba/commit/89d854d7f556698f9e5c9de32ac663d78741e901))
- entrega de runtime Haskell e modernizacao da superficie do repositorio ([dd34cae](https://github.com/bernardopg/ioruba/commit/dd34cae5d2ef47202fbf29b376d70828b5b6b15b))

### Correcao de bugs

- foco da CI em checks acionaveis ([cdab0aa](https://github.com/bernardopg/ioruba/commit/cdab0aa493e5bf75412a822502978b9a6b15d161))
- manutencao de versionamento do release-please em package yaml ([ae44855](https://github.com/bernardopg/ioruba/commit/ae44855ec6776dbc62baf29065452fc2227ca3f9))
- CI mais rapida e com HLint passando ([bcae458](https://github.com/bernardopg/ioruba/commit/bcae458dc478c6773568ab3f8843d133ad1cbcf4))
- metadata sync ignorando corretamente quando token nao existe ([d59f445](https://github.com/bernardopg/ioruba/commit/d59f445c37c2c9212e8685f402699671b7b5687f))
- release-please atualizando arquivos de versao genericos ([d7c871d](https://github.com/bernardopg/ioruba/commit/d7c871d8cb5d361c2ff5b759e785aebdc0a90728))
- estabilizacao de automacao e conformidade com hlint ([0c7c114](https://github.com/bernardopg/ioruba/commit/0c7c11461a621bea55e568c7514f5ae5e374ba6a))

## [0.1.0] - 2025-12-22

### Adicionado

- baseline inicial com tag antes da fase atual de productizacao Haskell-first

[Não publicado]: https://github.com/bernardopg/ioruba/compare/v1.8.2...HEAD
[0.6.1]: https://github.com/bernardopg/ioruba/releases/tag/v0.6.1
[0.6.0]: https://github.com/bernardopg/ioruba/releases/tag/v0.6.0
[0.5.0]: https://github.com/bernardopg/ioruba/releases/tag/v0.5.0
[0.4.0]: https://github.com/bernardopg/ioruba/releases/tag/v0.4.0
[0.3.0]: https://github.com/bernardopg/ioruba/releases/tag/v0.3.0
[0.1.0]: https://github.com/bernardopg/ioruba/releases/tag/v0.1.0
