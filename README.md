# Language of Love — Lavender & Golden-Yellow Lotus Edition

> *Love has no language, yet every language knows how to express it.*

> **Branch:** `lavender-yellow-lotus` *(Looking for the original Crimson Rose edition? Switch to [`main`](../../tree/main) or view the [Crimson Rose live demo](https://rishisharma029.github.io/language-of-love/).)*

An interactive 3D generative art experience built with **React, TypeScript, Three.js, and custom GLSL shaders**. A luminous, photorealistically structured **Sacred Lotus (*Nelumbo*)** in **royal-to-pastel lavender and sunlit golden yellow**—complete with 52 pointed boat-shaped petals, a glowing golden stamen heart, 5 calyx sepals, a curved emerald S-stem, and two arched veined leaves—is constructed **entirely out of 22,186 individual typographic instances** of *"I love you"* written across **117 world languages** in their authentic native scripts.

**[Live Interactive Demo (Lavender & Yellow Lotus) on GitHub Pages →](https://rishisharma029.github.io/language-of-love/lotus/)**

<p align="center">
  <img src="docs/screenshots/hero-quote.png" alt="Language of Love — Lavender & Golden-Yellow Lotus Hero Portrait" width="100%" />
</p>

---

## Visual Journey (4-Act 25-Second Choreography)

| Act 1 · `bud` (`00:00 – 00:04`) | Act 3 · `bloom` Unfurling (`00:05.5 – 00:10.5`) |
| :---: | :---: |
| <img src="docs/screenshots/act1-bud.png" alt="Act 1 — Electric lavender and sunlit yellow lotus bud forming from streaming phrases" width="100%" /> | <img src="docs/screenshots/act3-bloom-unfurl.png" alt="Act 3 — Pointed lavender lotus petals opening sequentially around the golden-yellow heart" width="100%" /> |
| *Thousands of phrases stream inward from 3D space to form an electric lavender & golden-yellow lotus bud.* | *52 pointed boat-shaped lotus petals peel open petal-by-petal in golden-angle order (`137.508°`).* |

| Act 3 · Ultra-Macro Typography (`00:10.5 – 00:14.5`) | Act 4 · `quote` & Interactive Explore (`00:23.5 – 00:25+`) |
| :---: | :---: |
| <img src="docs/screenshots/act3-macro-typography.png" alt="Act 3 — Ultra-macro multi-script typography across golden-yellow and lavender lotus petals" width="100%" /> | <img src="docs/screenshots/hero-quote.png" alt="Act 4 — Full Lavender & Golden-Yellow Lotus with emerald stem, arched leaves, and poetic quote" width="100%" /> |
| *Razor-sharp 4K Noto script atlas maintains legibility across sunlit golden and lavender petals.* | *Damped `OrbitControls` unlock seamlessly for 360° zoom & hover language inspection.* |

---

## Key Features

- **Sacred Lotus Botanical Geometry (`52` Petals + Golden Stamen Crown):**
  - `19,200` instances sculpted across pointed lanceolate boat-shaped lotus petals (`137.508°` Fibonacci phyllotaxis) with deep canoe cupping, central keel ridge, and upward-lifting tips.
  - **Golden-Yellow & Lavender Palette:** Saffron-amber & sunlit lemon-gold inner stamen crown (`#ca8a04` → `#fde047` → `#fef9c3`), warm yellow-to-cream-to-lavender mid-crown petals, and royal-to-pastel lavender outer petals (`#5b21b6` → `#a78bfa` → `#c4b5fd`) traced with sunlit yellow-gold perimeter contours.
  - `2,986` bioluminescent emerald/mint instances forming **5 calyx sepals** (`650`), a **curved S-stem** (`1,236`), and **two arched veined leaves** (`1,100`).
- **117 Authentic World Languages & Zero-Tofu 4K Atlas:**
  - Preloads Google Fonts **Noto** families via `document.fonts.load` + `document.fonts.ready` and shelf-packs all 117 phrases into a **4096×4096 mipmapped `CanvasTexture`** with `maxAnisotropy` and preserved per-phrase aspect ratios.
- **Custom GLSL Shaders & Post-Processing:**
  - Compact 11-slot `InstancedBufferGeometry` driving quintic cosmic gather, cohesive **petal-by-petal** bloom cascades, quaternion `slerp` surface orientation, subtle breathing motion, Fresnel rim glow, depth-based macro contrast, and `gl_FrontFacing` UV un-mirroring.
  - `EffectComposer` + `UnrealBloomPass` + `OutputPass` with `ACESFilmicToneMapping`.
  - Minimalist HUD with telemetry (`22,186` / `117`), `made by Rishi Sharma` creator signature, clickable phase indicators (`bud`, `stem`, `bloom`, `quote`), timeline scrubber, Play/Pause/Replay controls, post-playback `OrbitControls`, and hover language tooltips.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **3D & Shaders:** Three.js (`InstancedBufferGeometry`, `ShaderMaterial`, `CatmullRomCurve3`, `OrbitControls`)
- **Post-Processing:** `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`
- **Typography:** Offscreen `4096×4096` Canvas2D Atlas + Google Fonts Noto Families

---

## Local Development

```bash
git clone -b lavender-yellow-lotus https://github.com/Rishisharma029/language-of-love.git
cd language-of-love
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Project Structure

```text
src/
├── data/
│   └── languages.ts         # Curated 117-language dataset ("I love you" in native scripts)
├── graphics/
│   ├── textAtlas.ts         # Multi-script font loader & 4096×4096 shelf-packed CanvasTexture
│   ├── roseGeometry.ts      # Parametric 52-petal Sacred Lotus, sepals, curved stem & leaves (22,186 instances)
│   ├── roseShaders.ts       # Custom GLSL vertex/fragment shaders (petal-by-petal cascade & un-mirroring)
│   └── timeline.ts          # 25s 4-act CatmullRomCurve3 camera choreography & telemetry curves
├── components/
│   ├── RoseCanvas.tsx       # Three.js renderer, EffectComposer bloom, OrbitControls & raycast hover
│   └── HudOverlay.tsx       # Minimalist telemetry, creator mark, clickable timeline bar & Act 4 quote
├── App.tsx
└── index.css
```

---

## Contributing, Code of Conduct & License

- **Code of Conduct:** Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before contributing or opening discussions.
- **License:** Distributed under the [MIT License](LICENSE) — © 2026 **Rishi Sharma**.
