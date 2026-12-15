# Language of Love

> *Love has no language, yet every language knows how to express it.*

An interactive 3D generative art experience built with **React, TypeScript, Three.js, and custom GLSL shaders**. A luminous, photorealistically structured 3D blooming rose—complete with 52 sculpted petals, inner Fibonacci spiral heart, 5 calyx sepals, a curved S-stem, and two arched veined leaves—is constructed **entirely out of 22,186 individual typographic instances** of *"I love you"* written across **117 world languages** in their authentic native scripts.

**[Live Interactive Demo on GitHub Pages →](https://rishisharma029.github.io/language-of-love/)**

<p align="center">
  <img src="docs/screenshots/hero-quote.png" alt="Language of Love — Full Bloom Hero Portrait & Poetic Quote" width="100%" />
</p>

---

## Visual Journey (4-Act 25-Second Choreography)

| Act 1 · `bud` (`00:00 – 00:04`) | Act 3 · `bloom` Unfurling (`00:05.5 – 00:10.5`) |
| :---: | :---: |
| <img src="docs/screenshots/act1-bud.png" alt="Act 1 — Glowing neon-pink ovoid rosebud forming from streaming phrases" width="100%" /> | <img src="docs/screenshots/act3-bloom-unfurl.png" alt="Act 3 — Cohesive petal-by-petal bloom cascade & crimson spiral vortex" width="100%" /> |
| *Thousands of phrases stream inward from 3D space to weave a glowing ovoid rosebud.* | *52 Fibonacci petals peel open sequentially outer-to-inner in golden-angle order (`137.508°`).* |

| Act 3 · Ultra-Macro Typography (`00:10.5 – 00:14.5`) | Act 4 · `quote` & Interactive Explore (`00:23.5 – 00:25+`) |
| :---: | :---: |
| <img src="docs/screenshots/act3-macro-typography.png" alt="Act 3 — Ultra-macro typography across layered crimson and blush rose petals" width="100%" /> | <img src="docs/screenshots/hero-quote.png" alt="Act 4 — Full upward-cupped rose chalice, emerald stem & leaves, and poetic quote" width="100%" /> |
| *Razor-sharp 4K Noto script atlas maintains legibility right inside the rose petals.* | *Damped `OrbitControls` unlock seamlessly for 360° zoom & hover language inspection.* |

---

## Key Features

- **117 Authentic World Languages & Zero-Tofu Atlas:**
  - Curated dataset covering Latin, Devanagari, Bengali, Hangul, Kana/Kanji, Simplified & Traditional Chinese, Arabic, Urdu, Persian, Hebrew, Cyrillic, Greek, Tamil, Telugu, Malayalam, Kannada, Odia, Punjabi, Gujarati, Georgian, Armenian, Ethiopic, Thai, Khmer, Lao, Myanmar, Sinhala, and more.
  - Preloads script-specific **Google Fonts Noto** families via `document.fonts.load` + `document.fonts.ready` before shelf-packing all 117 phrases into a **4096×4096 mipmapped `CanvasTexture`** with `maxAnisotropy` and preserved per-phrase aspect ratios.
- **Exact `22,186` GPU-Instanced Typographic Quads:**
  - `19,200` instances sculpted across **52 Fibonacci petals** (`137.508°` phyllotaxis) with deep spoon cupping, rolled velvet corners, base-to-rim crimson-to-blush color gradients, and luminous lace perimeter contours.
  - `2,986` bioluminescent emerald/mint instances forming **5 calyx sepals** (`650`), a **curved S-stem** (`1,236`), and **two arched veined leaves** (`1,100`).
- **Custom GLSL Vertex & Fragment Shaders:**
  - Compact 11-slot `InstancedBufferGeometry` layout (`Base` + `Petals`) driving quintic cosmic gather, cohesive **petal-by-petal** bloom cascades, quaternion `slerp` surface orientation, subtle breathing motion, Fresnel rim glow, depth-based macro separation, and `gl_FrontFacing` UV horizontal un-mirroring so underside text always reads forward.
- **Post-Processing & Interactive Controls:**
  - Tuned `EffectComposer` + `UnrealBloomPass` + `OutputPass` with `ACESFilmicToneMapping`.
  - Minimalist telemetry HUD (`sentences` / `22,186`, `languages` / `117`), clickable phase indicators (`bud`, `stem`, `bloom`, `quote`), timeline scrubber, Play/Pause/Replay controls, damped `OrbitControls` after playback, and hover tooltips identifying each language and native script.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **3D & Shaders:** Three.js (`InstancedBufferGeometry`, `ShaderMaterial`, `CatmullRomCurve3`, `OrbitControls`)
- **Post-Processing:** `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`
- **Typography:** Offscreen `4096×4096` Canvas2D Atlas + Google Fonts Noto Families

---

## Local Development

```bash
git clone https://github.com/Rishisharma029/language-of-love.git
cd language-of-love
npm install
npm run dev
```

Build for production or deploy to GitHub Pages:

```bash
npm run build
npm run deploy
```

---

## Project Structure

```text
src/
├── data/
│   └── languages.ts         # Curated 117-language dataset ("I love you" in native scripts)
├── graphics/
│   ├── textAtlas.ts         # Multi-script font loader & 4096×4096 shelf-packed CanvasTexture
│   ├── roseGeometry.ts      # Parametric 52-petal rose, sepals, curved stem & leaves (22,186 instances)
│   ├── roseShaders.ts       # Custom GLSL vertex/fragment shaders (petal-by-petal cascade & un-mirroring)
│   └── timeline.ts          # 25s 4-act CatmullRomCurve3 camera choreography & telemetry curves
├── components/
│   ├── RoseCanvas.tsx       # Three.js renderer, EffectComposer bloom, OrbitControls & raycast hover
│   └── HudOverlay.tsx       # Minimalist telemetry, clickable timeline bar, controls & Act 4 quote
├── App.tsx
└── index.css
```

---

## Contributing, Code of Conduct & License

- **Code of Conduct:** Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before contributing or opening discussions.
- **License:** Distributed under the [MIT License](LICENSE) — © 2026 **Rishi Sharma**.

