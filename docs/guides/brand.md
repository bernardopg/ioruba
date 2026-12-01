# Ioruba brand

Ioruba should look like the instrument it is: a small piece of precise desk
hardware with software that reports its state honestly. The identity is
industrial and calm, with warm copper for the parts you touch and teal for the
signal that comes back.

![Ioruba OG image: the controller with three copper knobs next to the headline "Your desktop audio, on real knobs."](../assets/brand/og-image.png)

## Mark

The mark is a knob seen from above. A 270° scale opens at the bottom like a
real potentiometer travel, the teal arc shows the level, and the copper cap
carries a pointer at about half past one. It never uses a gap at the top with a
vertical line: that reads as a power symbol.

| Variant | Use | File |
| --- | --- | --- |
| App tile | app icon, favicon, avatars | [`ioruba-app-icon.svg`](../assets/brand/ioruba-app-icon.svg) |
| Mark on dark | dark interfaces, the docs site in dark mode | [`ioruba-mark-dark.svg`](../assets/brand/ioruba-mark-dark.svg) |
| Mark on light | light interfaces, print | [`ioruba-mark-light.svg`](../assets/brand/ioruba-mark-light.svg) |
| Mono black / white | engraving, stickers, one-colour print | [`ioruba-mark-mono.svg`](../assets/brand/ioruba-mark-mono.svg), [`ioruba-mark-mono-white.svg`](../assets/brand/ioruba-mark-mono-white.svg) |
| Horizontal logo | headers, banners, slides | [`ioruba-logo-dark.svg`](../assets/brand/ioruba-logo-dark.svg), [`ioruba-logo-light.svg`](../assets/brand/ioruba-logo-light.svg) |
| Wordmark | text-only places (uses `currentColor`) | [`ioruba-wordmark.svg`](../assets/brand/ioruba-wordmark.svg) |

Rules:

- Keep clear space of at least half the mark's width on every side.
- Minimum size: 16 px for the app tile, 20 px for the bare mark, 96 px wide for
  the horizontal logo.
- Do not rotate the pointer, recolour the scale, add effects or place the mark
  on a busy photo without a solid panel behind it.
- The name is written **Ioruba** in sentences and **ioruba** only in the
  wordmark.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| Copper 500 | `#e0954f` | knob cap, primary action on dark |
| Copper 600 | `#b5652a` | primary action on light, gradient end |
| Teal 500 | `#2fc4b2` | signal, level arc, "connected" state |
| Teal 700 | `#0f7d71` | signal on light backgrounds |
| Graphite 900 | `#0f1416` | dark background |
| Graphite 850 | `#141b1e` | dark panels |
| Paper 100 | `#f4efe7` | light background |
| Paper 200 | `#ece6dc` | text on dark, light panels |

Copper means "you can act here"; teal means "the hardware is talking". Do not
use either as decoration, and avoid neon, rainbow RGB and glassmorphism.

## Typography

| Role | Typeface | Weights |
| --- | --- | --- |
| Display and headings | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | 500, 700 |
| Body and interface | [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) | 400, 600 |
| Telemetry, code, labels | [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | 400, 500 |

All three are under the SIL Open Font License. The desktop app and the docs
site load them from `@fontsource` packages; the site serves its own copies, so
it makes no request to a font CDN. Small uppercase labels use the mono face
with 0.14 em letter spacing, like the legends on a panel.

## Imagery

![Product render: graphite enclosure, three copper knobs with teal rings, an Arduino Nano behind a smoked window](../assets/brand/hero-device.jpg)

Product images are dark, low-key studio renders: graphite aluminium, brushed
copper knobs, a thin teal light at the base of each knob. Keep the left side
calm when text sits on top.

![Macro of a copper knob with a teal ring and engraved tick marks](../assets/brand/hero-knob-macro.jpg)

## Applications

![Brand applications: engraved enclosure lid, copper and teal stickers, a kraft box, a cable tag and a desk mat](../assets/brand/applications.jpg)

These renders explore how the dial reads when engraved, printed and debossed.
They are concepts, not products for sale.

## Social and repository images

| Image | Size | File |
| --- | --- | --- |
| Open Graph / link preview | 1200 × 630 | [`og-image.png`](../assets/brand/og-image.png) |
| GitHub social preview | 1280 × 640 | [`social-preview.png`](../assets/brand/social-preview.png) |
| README banner | 1280 × 440 | [`banner.png`](../assets/banner.png) |
| Touch and manifest icons | 180, 192, 512 | [`apple-touch-icon.png`](../assets/brand/apple-touch-icon.png), [`icon-192.png`](../assets/brand/icon-192.png), [`icon-512.png`](../assets/brand/icon-512.png) |

The GitHub social preview is uploaded by hand in **Settings → General → Social
preview**; GitHub has no API for it.

## Regenerating the kit

Every file above comes from `scripts/brand/generate.py`:

```bash
python3 scripts/brand/generate.py   # SVGs, icons, OG image, banner, web artwork
npm run desktop:icons               # app icons from the new app-icon.svg
```

It needs Python with `fontTools`, `rsvg-convert`, ImageMagick 7 and a headless
Chrome or Chromium. The photographic masters live in `scripts/brand/source/`;
they were generated once with an image model from the prompts in
[`PROMPT.md`](../../scripts/brand/source/PROMPT.md) and are edited only by
replacing them.

![Logo exploration sheet from the image model: six dial and signal marks in copper, teal and graphite](../assets/brand/logo-concepts.jpg)

The exploration sheet above is where the final mark started (top right of the
second row); the shipped mark is drawn by hand in SVG so it stays sharp at
16 px.
