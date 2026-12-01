# Automação do repositório

Atualizações de dependências, releases, limpeza de branches, o deploy da
documentação e um health check semanal rodam no GitHub Actions sem o dono. O
dono só é notificado quando algo precisa de decisão ou de correção.

## Fluxo semanal

| Quando (America/Sao_Paulo) | O que acontece | Workflow |
| --- | --- | --- |
| Segunda 06:00 | O Dependabot abre no máximo um PR por ecossistema e tipo: npm, Cargo e GitHub Actions, grupos minor+patch e major. | `.github/dependabot.yml` |
| Minutos depois | O CI completo roda em cada PR. Ao terminar, o job *Automation* dispara a fila. | `ci.yml` |
| A cada CI que termina | A fila mescla um PR por vez, depois que o CI completo passou num commit atualizado com a `main`. | `dependabot-queue.yml` |
| Depois do último merge | O CI da `main` passa e o job *Automation* dispara o release train. | `ci.yml` |
| 2 h depois do PR mais recente do Dependabot | O release train escreve o commit e a tag da release e dispara a release. | `auto-release.yml` |
| Logo em seguida | Bundles, feed do updater, gerenciadores de pacote e AUR são publicados; falhas alertam o dono. | `release.yml` |
| Domingo 09:00 | Health check: CI completo na `main`, última release, feed do updater, AUR, sites, TLS. | `health.yml` |
| A cada hora | Branches mescladas são apagadas; checks que faltam na `main` são iniciados; `main` vermelha alerta o dono. | `maintenance.yml` |

## Fila do Dependabot

`dependabot-queue.yml` roda quando o CI de uma branch do Dependabot termina, a
cada hora como rede de segurança e manualmente
(`gh workflow run dependabot-queue.yml`). Só lê metadados e chama a API do
GitHub: nunca faz checkout nem executa código do PR.

1. **Classificação**, pelo `update-type` da mensagem de commit do Dependabot:
   - patch ou minor: rótulo `automerge`;
   - major, ou sem classificação: rótulo `needs-review`, o dono é atribuído e
     mencionado. Adicione `automerge` para aprovar; feche o PR para recusar.
2. **Atualizado com a `main`**: um PR atrás da `main` é rebaseado nela e o CI
   roda de novo. Com conflito, a fila pede ao Dependabot
   (`@dependabot rebase`) e segue para o próximo.
3. **Merge**: com o check *CI Result* verde no commit exato do PR e nenhum
   outro check com falha (CodeQL, varredura de segredos, status externos), a
   fila faz squash merge com `--match-head-commit`, apaga a branch e inicia os
   checks da nova `main`.
4. **Falha**: os jobs com falha rodam mais uma vez. Na segunda falha o PR
   recebe `needs-attention`, o dono é atribuído e mencionado, e a fila o pula
   até chegar um commit novo (ou até o rótulo ser removido).

Só um PR fica em andamento (rebaseado, esperando o CI) por vez, então cada
merge foi testado contra a `main` em que entra. Commits de alguém que não seja
o Dependabot ou o dono param a fila para aquele PR.

*CI Result* é o job agregador do `ci.yml`: só passa quando todos os jobs do CI
passaram, incluindo **Tauri Shell Build (Linux)** (o binário desktop em perfil
release), os smoke tests de áudio nativo em macOS e Windows e a matriz de
firmware.

## Release train

`auto-release.yml` roda depois que o CI da `main` passa, a cada 3 horas e
manualmente. Só lança quando tudo isto vale:

- a variável de repositório `AUTO_RELEASE` não é `false`;
- a `main` tem commits desde a última tag, pelo menos um do Dependabot (uma
  execução manual com `force` dispensa isso);
- nenhum PR do Dependabot continua na fila (`automerge` sem
  `needs-attention`); majors aguardando revisão não seguram a release;
- nenhum PR do Dependabot foi bloqueado (`needs-attention`) nas últimas
  24 horas, para que uma falha passageira que o dono reexecuta não divida a
  release da semana; depois de 24 horas o resto sai sem ele;
- o PR mais recente do Dependabot foi aberto há pelo menos 2 horas, então a
  rodada de segunda está completa.

Um disparo manual feito por uma pessoa ignora as duas últimas regras.
- *CI Result* está verde no commit da `main`.

`scripts/release/prepare-release.mjs` então atualiza todas as fontes de versão
(`package.json`, `apps/desktop/package.json`, `package-lock.json`,
`tauri.conf.json`, `Cargo.toml`, `Cargo.lock`) e escreve a nova seção do
`CHANGELOG.md` e do espelho PT-BR:

- as notas em `## [Unreleased]` vão para a release;
- as atualizações de dependências entram em *Changed* / *Alterado*, agrupadas
  em pacotes npm, crates Rust e GitHub Actions;
- sem notas em Unreleased, os assuntos de commits `feat:` e `fix:` preenchem
  *Added* e *Fixed* (só em inglês).

O bump é patch, ou minor quando Unreleased tem `### Added` ou um commit
`feat:`. O train nunca faz release major. O commit
`chore(release): prepare vX.Y.Z` e a tag anotada sobem num único push
atômico, e então o `release.yml` é disparado para a tag.

Pause o train com `gh variable set AUTO_RELEASE --body false`; retome com
`gh variable delete AUTO_RELEASE`. Lance à mão quando quiser com
`gh workflow run auto-release.yml -f bump=minor -f force=true`, ou com os
passos manuais de [Release distribution](../../../guides/release-distribution.md).

## Notificações

A automação fica em silêncio enquanto tudo passa. Ela notifica o dono de duas
formas, ambas no GitHub:

- **No PR**: `needs-review` (major) e `needs-attention` (bloqueado) atribuem e
  mencionam o dono.
- **Issues `automation-alert`**, atribuídas ao dono, uma por problema:
  `release` (um job do `release.yml` falhou), `release-train`, `main-ci` (o CI
  da `main` está vermelho) e `health`. Falhas repetidas comentam na issue
  aberta uma vez por mensagem diferente; a issue fecha sozinha quando a
  próxima execução passa.

Para receber só isso, ajuste o *Watch* do repositório para *Participating and
@mentions*: as notificações dos PRs do Dependabot param, e atribuições e
menções continuam chegando.

## Branches

`gh pr merge` com `GITHUB_TOKEN` não envia evento `push` nem `closed`, então
nenhum workflow inicia na `main` e o auto-delete do repositório pula a branch.
A fila apaga a branch que mescla; `maintenance.yml` apaga qualquer outra branch
mesclada cuja ponta está na `main` (ou cujo head é o commit mesclado) e inicia
CI, CodeQL, a varredura de segredos e o site de docs para um commit da `main`
sem execução.

Localmente, depois do pull: `git fetch --prune` e `git branch --merged main`
listam o que pode sair.

## Site de documentação

O `docs-site.yml` gera o site com `scripts/site/build.mjs` (o build falha em
qualquer link interno quebrado) e publica na **Hostinger**,
`https://ioruba.bebitterbebetter.com.br`. A raiz do subdomínio é
`public_html/ioruba` dentro do site BeBitter, cujo deploy exclui esse
diretório (`scripts/deploy.ts` no BeBitter). O deploy confere o caminho contra
o padrão de subdomínio e o marcador `.ioruba-docs-root`, faz backup em
`~/backups/ioruba-docs` (mantém 5), sincroniza com
`rsync --delete --delay-updates`, testa o site no ar (o `revision.txt` novo,
páginas, assets, índice de busca, 404, redirect para HTTPS) e restaura o
backup se o teste falhar.

O GitHub Pages não recebe mais deploy. `https://bernardopg.github.io/ioruba/`
serve um stub de redirecionamento único que leva cada caminho antigo ao mesmo
caminho no domínio novo.

O environment `hostinger-docs` guarda a chave SSH (`HOSTINGER_SSH_KEY`, usada
só por este deploy), a chave do servidor fixada (`HOSTINGER_KNOWN_HOSTS`) e as
variáveis `HOSTINGER_HOST`, `HOSTINGER_PORT`, `HOSTINGER_USER`,
`HOSTINGER_DOCS_PATH` e `DOCS_SITE_URL`. Só a `main` pode fazer deploy nele.
Para revogar a chave, remova a linha `ioruba-docs-deploy@github-actions` de
`~/.ssh/authorized_keys` no servidor.

## Configurações das quais isto depende

- Cada workflow e job declara as próprias `permissions`, então o resultado
  não depende do padrão do repositório para o `GITHUB_TOKEN`.
- *Allow auto-merge* e *Automatically delete head branches* ligados.
- Rótulos: `automerge`, `needs-review`, `needs-attention` e
  `automation-alert` (os workflows criam quando faltam).
- `release.yml` e `health.yml` reutilizam o `ci.yml` e concedem
  `actions: write` só porque o job *Automation* (pulado) o declara.
