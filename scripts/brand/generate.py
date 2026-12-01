#!/usr/bin/env python3
"""Regenerates the Ioruba brand kit.

Outputs (committed):
  docs/assets/brand/*.svg           mark, lockups, wordmark, app tile
  docs/assets/brand/*.png|webp|jpg  favicons, OG/social images, artwork
  docs/assets/banner.png            README banner
  docs-site/public/favicon.ico
  apps/desktop/src-tauri/icons/app-icon.svg   (then run `npm run desktop:icons`)

Inputs: the artwork masters in scripts/brand/source/ (generated once with an
image model, see source/PROMPT.md) and the Space Grotesk / Instrument Sans /
JetBrains Mono fonts installed by `npm install`.

Requires: python3 with fontTools, rsvg-convert, ImageMagick 7 (`magick`) and
Google Chrome or Chromium (headless, for the OG image and the banner).

    python3 scripts/brand/generate.py
"""
import math
import os
import shutil
import subprocess
import tempfile

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "scripts", "brand", "source")
OUT = os.path.join(ROOT, "docs", "assets", "brand")
FONTS = os.path.join(ROOT, "node_modules", "@fontsource")

# Palette (also in docs-site/public/assets/site.css and docs/guides/brand.md)
COPPER_A, COPPER_B = "#e0954f", "#b5652a"
TEAL = "#2fc4b2"
GRAPHITE = "#11171a"
PAPER = "#ece6dc"
TRACK_DARK, TRACK_LIGHT = "#2a3539", "#d3cabd"

VALUE = 322  # pointer angle in degrees (SVG y-down): about half past one


def point(angle, r, cx=32.0, cy=32.0):
    t = math.radians(angle)
    return cx + r * math.cos(t), cy + r * math.sin(t)


def arc(a0, a1, r):
    xa, ya = point(a0, r)
    xb, yb = point(a1, r)
    large = 1 if (a1 - a0) % 360 > 180 else 0
    return f"M{xa:.2f} {ya:.2f}A{r} {r} 0 {large} 1 {xb:.2f} {yb:.2f}"


def mark(track, level=TEAL, knob="url(#ioruba-copper)", pointer=GRAPHITE, track_opacity=1.0):
    """The knob: a 270° scale (open at the bottom), a teal level arc, a copper cap."""
    defs = ""
    if knob.startswith("url"):
        defs = (
            '<defs><linearGradient id="ioruba-copper" x1="0" y1="0" x2="1" y2="1">'
            f'<stop offset="0" stop-color="{COPPER_A}"/><stop offset="1" stop-color="{COPPER_B}"/>'
            "</linearGradient></defs>"
        )
    p1, p2 = point(VALUE, 4.5), point(VALUE, 12.5)
    op = f' stroke-opacity="{track_opacity}"' if track_opacity < 1 else ""
    return (
        defs
        + '<g fill="none" stroke-linecap="round" stroke-width="5">'
        + f'<path d="{arc(135, 405, 26)}" stroke="{track}"{op}/>'
        + f'<path d="{arc(135, VALUE, 26)}" stroke="{level}"/></g>'
        + f'<circle cx="32" cy="32" r="17.5" fill="{knob}"/>'
        + f'<path d="M{p1[0]:.2f} {p1[1]:.2f}L{p2[0]:.2f} {p2[1]:.2f}" stroke="{pointer}" stroke-width="4.5" stroke-linecap="round"/>'
    )


def svg(width, height, body, viewbox=None, title="Ioruba"):
    viewbox = viewbox or f"0 0 {width} {height}"
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" width="{width}" height="{height}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


def tile(radius=15):
    return (
        '<defs><linearGradient id="ioruba-tile" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="#1d2629"/><stop offset="1" stop-color="#0d1214"/></linearGradient></defs>'
        f'<rect width="64" height="64" rx="{radius}" fill="url(#ioruba-tile)"/>'
        f'<rect x="1" y="1" width="62" height="62" rx="{radius - 1}" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>'
        '<g transform="translate(32 32) scale(.82) translate(-32 -32)">' + mark(TRACK_DARK) + "</g>"
    )


def wordmark(size=100.0, tracking=-2.0):
    font = TTFont(os.path.join(FONTS, "space-grotesk", "files", "space-grotesk-latin-700-normal.woff"))
    upm = font["head"].unitsPerEm
    scale = size / upm
    cmap, glyphs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
    ascent = font["hhea"].ascent * scale
    x, parts = 0.0, []
    for ch in "ioruba":
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, ascent)))
        parts.append(pen.getCommands())
        x += hmtx[name][0] * scale + tracking
    return " ".join(parts), x - tracking, ascent


def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    mode = "wb" if isinstance(data, bytes) else "w"
    with open(path, mode) as fh:
        fh.write(data)


def run(*cmd):
    subprocess.run(cmd, check=True)


def build_svgs():
    view = "3.5 3.5 57 57"
    write(f"{OUT}/ioruba-app-icon.svg", svg(64, 64, tile()))
    write(f"{OUT}/ioruba-mark-dark.svg", svg(64, 64, mark(TRACK_DARK, pointer=GRAPHITE), view))
    write(f"{OUT}/ioruba-mark-light.svg", svg(64, 64, mark(TRACK_LIGHT), view))
    write(f"{OUT}/ioruba-mark-mono.svg", svg(64, 64, mark("#000", "#000", "#000", "#fff", 0.3), view))
    write(f"{OUT}/ioruba-mark-mono-white.svg", svg(64, 64, mark("#fff", "#fff", "#fff", "#000", 0.3), view))

    path, width, ascent = wordmark()
    write(f"{OUT}/ioruba-wordmark.svg", svg(round(width) + 2, round(ascent) + 4, f'<path fill="currentColor" d="{path}"/>'))
    for variant, track, ink in (("dark", TRACK_DARK, PAPER), ("light", TRACK_LIGHT, GRAPHITE)):
        height, scale, wm_scale, gap = 64, 64 / 57, 0.52, 14
        x0 = 57 * scale + gap
        y0 = (height - ascent * wm_scale) / 2 + 2
        total = round(x0 + width * wm_scale + 4)
        body = (
            f'<g transform="scale({scale:.4f}) translate(-3.5 -3.5)">{mark(track)}</g>'
            f'<path transform="translate({x0:.2f} {y0:.2f}) scale({wm_scale})" fill="{ink}" d="{path}"/>'
        )
        write(f"{OUT}/ioruba-logo-{variant}.svg", svg(total, height, body))

    # Desktop app icon: the same tile at 512 px (tauri icon rasterises it).
    app_icon = svg(512, 512, tile(15), "0 0 64 64")
    write(os.path.join(ROOT, "apps/desktop/src-tauri/icons/app-icon.svg"), app_icon)


def build_icons(tmp):
    icon = f"{OUT}/ioruba-app-icon.svg"
    for size in (16, 32, 48):
        run("rsvg-convert", "-w", str(size), "-h", str(size), icon, "-o", f"{tmp}/fav-{size}.png")
    run("magick", f"{tmp}/fav-16.png", f"{tmp}/fav-32.png", f"{tmp}/fav-48.png",
        os.path.join(ROOT, "docs-site/public/favicon.ico"))
    # Full-bleed variants: iOS and Android mask the corners themselves.
    full = svg(64, 64, tile(0).replace('rx="-1"', 'rx="0"'))
    write(f"{tmp}/full.svg", full)
    for name, size in (("apple-touch-icon.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)):
        run("rsvg-convert", "-w", str(size), "-h", str(size), f"{tmp}/full.svg", "-o", f"{OUT}/{name}")


def build_artwork():
    # Web derivatives of the masters: WebP for modern browsers, JPEG fallback.
    for name, width in (("hero-device", 1536), ("applications", 1536), ("hero-knob-macro", 1024), ("logo-concepts", 1024)):
        src = f"{SRC}/{name}.jpg"
        run("magick", src, "-resize", f"{width}x>", "-strip", "-quality", "78", f"{OUT}/{name}.webp")
        run("magick", src, "-resize", f"{width}x>", "-strip", "-interlace", "Plane", "-quality", "82", f"{OUT}/{name}.jpg")


def chrome():
    for name in ("google-chrome-stable", "google-chrome", "chromium", "chromium-browser"):
        found = shutil.which(name)
        if found:
            return found
    raise SystemExit("Chrome or Chromium is required for the OG image and the banner")


def font_face(family, file, weight):
    return (f'@font-face{{font-family:"{family}";font-weight:{weight};'
            f'src:url("file://{FONTS}/{file}") format("woff2")}}')


CARD_CSS = "".join([
    font_face("Space Grotesk", "space-grotesk/files/space-grotesk-latin-700-normal.woff2", 700),
    font_face("Instrument Sans", "instrument-sans/files/instrument-sans-latin-400-normal.woff2", 400),
    font_face("Instrument Sans", "instrument-sans/files/instrument-sans-latin-600-normal.woff2", 600),
    font_face("JetBrains Mono", "jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", 500),
]) + """
*{margin:0;box-sizing:border-box}
html,body{background:transparent}
.card{position:relative;overflow:hidden;width:var(--w);height:var(--h);border-radius:var(--r);
  background:#0e1315 url("file://%(src)s/panel-texture.jpg") center/cover;color:#ece6dc;
  font-family:"Instrument Sans",sans-serif}
.card::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.art{position:absolute;right:var(--art-right);top:var(--art-top);height:var(--art-h);
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24%%);mask-image:linear-gradient(90deg,transparent 0,#000 24%%)}
.copy{position:absolute;left:var(--pad);top:0;bottom:0;width:var(--copy-w);display:flex;flex-direction:column;justify-content:center;gap:var(--gap)}
.logo{height:var(--logo-h);align-self:flex-start;margin-bottom:6px}
.pill{display:inline-flex;align-items:center;gap:.6em;align-self:flex-start;padding:.45em .9em;border-radius:99px;
  border:1px solid rgba(47,196,178,.35);background:rgba(47,196,178,.1);color:#7fe0d3;
  font:500 var(--pill) "JetBrains Mono",monospace;letter-spacing:.12em;text-transform:uppercase}
.pill i{width:.6em;height:.6em;border-radius:50%%;background:#2fc4b2;box-shadow:0 0 0 .25em rgba(47,196,178,.18)}
h1{font:700 var(--title)/1.02 "Space Grotesk",sans-serif;letter-spacing:-.025em;color:#f4efe6}
h1 em{font-style:normal;color:#e0954f}
p{font-size:var(--lead);line-height:1.4;color:#b9c2c0}
.foot{position:absolute;left:var(--pad);right:var(--pad);bottom:var(--foot-b);display:flex;justify-content:space-between;
  font:500 var(--mono) "JetBrains Mono",monospace;color:#7d8a89;letter-spacing:.04em}
.foot b{color:#2fc4b2;font-weight:500}
"""


def card_html(variant):
    sizes = {
        # name: (w, h, radius, pad, copy width, logo h, title, lead, pill, mono, gap, art right, art top, art h, foot bottom)
        "og": (1200, 630, 0, 72, 600, 46, 62, 24, 15, 17, 26, -70, -10, 660, 40),
        "social": (1280, 640, 0, 80, 640, 48, 64, 25, 15, 17, 26, -60, -16, 680, 42),
        "banner": (1280, 440, 22, 64, 640, 40, 50, 20, 13, 14, 18, -40, -46, 540, 26),
    }[variant]
    w, h, r, pad, copy_w, logo_h, title, lead, pill, mono, gap, art_r, art_t, art_h, foot_b = sizes
    css = CARD_CSS % {"src": SRC}
    tagline = "Arduino + 3 knobs · Tauri desktop app · Linux, Windows, macOS"
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{css}
:root{{--w:{w}px;--h:{h}px;--r:{r}px;--pad:{pad}px;--copy-w:{copy_w}px;--logo-h:{logo_h}px;--title:{title}px;
--lead:{lead}px;--pill:{pill}px;--mono:{mono}px;--gap:{gap}px;--art-right:{art_r}px;--art-top:{art_t}px;--art-h:{art_h}px;--foot-b:{foot_b}px}}
</style></head><body><div class="card">
<img class="art" src="file://{SRC}/hero-device.jpg" alt="">
<div class="copy">
  <img class="logo" src="file://{OUT}/ioruba-logo-dark.svg" alt="">
  <span class="pill"><i></i>Link established</span>
  <h1>Your desktop audio,<br><em>on real knobs.</em></h1>
  <p>{tagline}</p>
</div>
<div class="foot"><span>ioruba.bebitterbebetter.com.br</span><span><b>HELLO</b> protocol=2 · 512|768|1023</span></div>
</div></body></html>"""


def build_cards(tmp):
    browser = chrome()
    targets = (
        ("og", 1200, 630, f"{OUT}/og-image.png"),
        ("social", 1280, 640, f"{OUT}/social-preview.png"),
        ("banner", 1280, 440, os.path.join(ROOT, "docs/assets/banner.png")),
    )
    for variant, w, h, dest in targets:
        page = f"{tmp}/{variant}.html"
        write(page, card_html(variant))
        shot = f"{tmp}/{variant}.png"
        run(browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
            "--force-device-scale-factor=1", "--default-background-color=00000000",
            f"--window-size={w},{h}", f"--screenshot={shot}", f"file://{page}")
        run("magick", shot, "-strip", "-define", "png:compression-level=9", dest)


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        build_svgs()
        build_icons(tmp)
        build_artwork()
        build_cards(tmp)
    print(f"Brand kit written to {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
