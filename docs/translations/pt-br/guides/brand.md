# Marca do Ioruba

O Ioruba deve parecer o instrumento que é: um hardware de mesa pequeno e preciso,
com um software que mostra o próprio estado com honestidade. A identidade é
industrial e calma: cobre quente para as partes que você toca e teal para o
sinal que volta.

![Imagem OG do Ioruba: o controlador com três knobs de cobre ao lado do título "Your desktop audio, on real knobs."](../../../assets/brand/og-image.png)

## Símbolo

O símbolo é um knob visto de cima. Uma escala de 270° abre embaixo, como o curso
de um potenciômetro de verdade; o arco teal mostra o nível; e a tampa de cobre
tem um ponteiro em torno de uma e meia. Ele nunca usa uma abertura no topo com
uma linha vertical: isso se lê como o símbolo de "ligar".

| Variante | Uso | Arquivo |
| --- | --- | --- |
| Ícone do app | ícone do app, favicon, avatares | [`ioruba-app-icon.svg`](../../../assets/brand/ioruba-app-icon.svg) |
| Símbolo no escuro | interfaces escuras, o site no modo escuro | [`ioruba-mark-dark.svg`](../../../assets/brand/ioruba-mark-dark.svg) |
| Símbolo no claro | interfaces claras, impressão | [`ioruba-mark-light.svg`](../../../assets/brand/ioruba-mark-light.svg) |
| Mono preto / branco | gravação, adesivos, impressão em uma cor | [`ioruba-mark-mono.svg`](../../../assets/brand/ioruba-mark-mono.svg), [`ioruba-mark-mono-white.svg`](../../../assets/brand/ioruba-mark-mono-white.svg) |
| Logo horizontal | cabeçalhos, banners, slides | [`ioruba-logo-dark.svg`](../../../assets/brand/ioruba-logo-dark.svg), [`ioruba-logo-light.svg`](../../../assets/brand/ioruba-logo-light.svg) |
| Logotipo | lugares só com texto (usa `currentColor`) | [`ioruba-wordmark.svg`](../../../assets/brand/ioruba-wordmark.svg) |

Regras:

- Deixe uma área livre de pelo menos metade da largura do símbolo em todos os lados.
- Tamanho mínimo: 16 px para o ícone do app, 20 px para o símbolo sozinho e
  96 px de largura para o logo horizontal.
- Não gire o ponteiro, não mude a cor da escala, não aplique efeitos e não
  coloque o símbolo sobre uma foto carregada sem um painel sólido atrás.
- O nome se escreve **Ioruba** em frases e **ioruba** apenas no logotipo.

## Cores

| Token | Hex | Papel |
| --- | --- | --- |
| Cobre 500 | `#e0954f` | tampa do knob, ação principal no escuro |
| Cobre 600 | `#b5652a` | ação principal no claro, fim do gradiente |
| Teal 500 | `#2fc4b2` | sinal, arco de nível, estado "conectado" |
| Teal 700 | `#0f7d71` | sinal em fundos claros |
| Grafite 900 | `#0f1416` | fundo escuro |
| Grafite 850 | `#141b1e` | painéis escuros |
| Papel 100 | `#f4efe7` | fundo claro |
| Papel 200 | `#ece6dc` | texto no escuro, painéis claros |

Cobre significa "você pode agir aqui"; teal significa "o hardware está
falando". Não use nenhuma das duas como decoração e evite neon, RGB arco-íris e
glassmorphism.

## Tipografia

| Papel | Fonte | Pesos |
| --- | --- | --- |
| Títulos | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | 500, 700 |
| Texto e interface | [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) | 400, 600 |
| Telemetria, código, rótulos | [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | 400, 500 |

As três usam a SIL Open Font License. O app desktop e o site carregam as fontes
dos pacotes `@fontsource`; o site serve as próprias cópias, então não faz
requisições a uma CDN de fontes. Rótulos pequenos em caixa alta usam a fonte
mono com espaçamento de 0,14 em, como as legendas de um painel.

## Imagens

![Render do produto: caixa de grafite, três knobs de cobre com anéis teal e um Arduino Nano atrás de uma janela fumê](../../../assets/brand/hero-device.jpg)

As imagens de produto são renders de estúdio escuros e discretos: alumínio
grafite, knobs de cobre escovado e uma luz teal fina na base de cada knob.
Mantenha o lado esquerdo calmo quando houver texto por cima.

![Macro de um knob de cobre com anel teal e marcações gravadas](../../../assets/brand/hero-knob-macro.jpg)

## Aplicações

![Aplicações da marca: tampa gravada, adesivos em cobre e teal, caixa kraft, etiqueta de cabo e mousepad](../../../assets/brand/applications.jpg)

Esses renders exploram como o dial funciona gravado, impresso e em baixo-relevo.
São conceitos, não produtos à venda.

## Imagens sociais e do repositório

| Imagem | Tamanho | Arquivo |
| --- | --- | --- |
| Open Graph / prévia de link | 1200 × 630 | [`og-image.png`](../../../assets/brand/og-image.png) |
| Social preview do GitHub | 1280 × 640 | [`social-preview.png`](../../../assets/brand/social-preview.png) |
| Banner do README | 1280 × 440 | [`banner.png`](../../../assets/banner.png) |
| Ícones de toque e manifest | 180, 192, 512 | [`apple-touch-icon.png`](../../../assets/brand/apple-touch-icon.png), [`icon-192.png`](../../../assets/brand/icon-192.png), [`icon-512.png`](../../../assets/brand/icon-512.png) |

O social preview do GitHub é enviado à mão em **Settings → General → Social
preview**; o GitHub não tem API para isso.

## Regenerar o kit

Todos os arquivos acima saem de `scripts/brand/generate.py`:

```bash
python3 scripts/brand/generate.py   # SVGs, ícones, imagem OG, banner, artes web
npm run desktop:icons               # ícones do app a partir do novo app-icon.svg
```

O script precisa de Python com `fontTools`, `rsvg-convert`, ImageMagick 7 e um
Chrome ou Chromium headless. Os masters fotográficos ficam em
`scripts/brand/source/`; foram gerados uma vez com um modelo de imagem a partir
dos prompts em [`PROMPT.md`](../../../../scripts/brand/source/PROMPT.md) e só mudam
quando são substituídos.

![Folha de exploração de logos do modelo de imagem: seis símbolos de dial e sinal em cobre, teal e grafite](../../../assets/brand/logo-concepts.jpg)

A folha de exploração acima é de onde o símbolo final partiu (à direita, na
segunda linha); o símbolo publicado é desenhado à mão em SVG para continuar
nítido em 16 px.
