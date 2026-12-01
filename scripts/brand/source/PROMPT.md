# Artwork prompts

The masters in this directory were generated on 2026-12-01 with the Codex CLI image generation tool from the prompt below, then saved as JPEG (quality 90). `scripts/brand/generate.py` builds every published size from them.

```text
You are producing raster brand artwork for "Ioruba", an open-source desktop audio controller: an Arduino Nano plus three rotary potentiometers in a small enclosure that controls computer volume (master, apps, microphone) through a Tauri desktop app.

Brand direction: industrial, calm, precise instrument / studio-lab hardware. Palette: deep graphite and slate (#0f1416, #161d20), warm copper (#d4823a, #b5652a), signal teal (#1fb3a1, #3ad1c0), off-white (#ece6dc). Matte materials, machined aluminium, brushed copper knob caps, subtle teal indicator LEDs. NO neon gamer look, NO glassmorphism, NO RGB rainbow, NO cyberpunk.

Use your image generation tool to create the images below. NO text, letters, numbers, logos or watermarks inside any image (text is added later in vector). Save each final image as PNG into the directory an output directory with exactly these file names (copy them there from wherever the tool saves them):

1. hero-device.png — landscape 3:2 (e.g. 1536x1024). Photoreal studio product shot, three-quarter view from slightly above, of a compact low-profile desktop controller: dark anodised graphite aluminium enclosure, three large knurled knobs in a row with brushed copper caps and a thin teal indicator ring around each, a small smoked-acrylic window showing a blue-green Arduino Nano board inside, a braided USB-C cable leaving the back. Placed on the right half of the frame; left 45% of the frame is calm dark negative space (graphite gradient) for headline text. Soft key light from upper left, faint teal rim light, shallow depth of field, very dark background.

2. hero-knob-macro.png — square 1:1 (1024x1024). Macro close-up of a single knurled copper knob cap with a teal LED arc glowing around its base on a matte graphite panel; tick marks engraved around it (no numbers). Dramatic but calm lighting, dark background.

3. logo-concepts.png — square 1:1. A clean flat vector-style concept sheet on an off-white background showing six different minimalist logo mark ideas for Ioruba on a grid: each combines the idea of a rotary knob / dial with a signal or the letter "i" (rendered only as geometry, not typography). Two-colour (copper and teal) plus graphite. Flat shapes, no gradients, no text.

4. applications.png — landscape 3:2. Photoreal flat-lay brand applications board on a dark slate surface: a graphite controller enclosure lid with a laser-engraved circular dial emblem, round vinyl stickers in copper and teal with a simple dial emblem, a kraft cardboard box with a debossed dial emblem, a woven USB cable tag, a desk mat corner with engraved tick marks. Emblems are simple circles with a pointer notch, no letters. Even overhead soft light.

5. panel-texture.png — landscape 16:9 (e.g. 1792x1024). Subtle, very dark top-down texture of a machined graphite instrument panel with fine engraved grid lines and faint tick marks, a soft copper glow at bottom-left and teal glow at top-right. Low contrast so text stays readable on it. Seamless-looking, no objects.

When done, list the five saved paths with their pixel dimensions. Do not create any other files.
```
