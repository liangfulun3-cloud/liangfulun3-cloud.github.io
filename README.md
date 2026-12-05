# LIANG LIVE — Interactive Digital Studio

> Generative visuals, tactile interfaces, and AI-native digital craft.

**Live Site:** [https://lianglive.com](https://lianglive.com)

A zero-dependency interactive web experience built with vanilla JavaScript, HTML5 Canvas 2D, and CSS. Designed as a continuous, tactile three-chapter journey instead of static slide decks.

## Highlights

- **Zero Dependencies** — Pure HTML, CSS, and ~1,650 lines of modular vanilla JavaScript with no frameworks or bundlers.
- **Continuous Analog Scroll Camera** — Smoothly damped scroll space (`0.00 → 2.00`) blending layered depth-of-field environment plates and foreground procedural rendering without abrupt slide snapping.
- **Three Real-Time Interactive Chapters**:
  1. **01 · Canopy (`The Living Bough`)** — Deterministic procedural woodland branches (`Mulberry32` PRNG) with cursor-proximity flora blooming (moss, grass, ferns, and multi-style wildflowers), drifting sunlit spores, and shedding petals.
  2. **02 · Archive (`Illustrated Folios`)** — Wind-drifted interactive manuscript sheets projected in pseudo-3D space that align on attention and open into an illustrated folio reader modal.
  3. **03 · Sanctuary (`Koi & Lotus Pond`)** — Real-time articulated koi swimming physics, interactive water ripples, and a frosted-glass studio contact card.
- **High-DPI & Tactile Polish** — Retina-aware canvas scaling (capped at `2x` DPR for 60 fps stability), custom dual-layer cursor feedback on pointer devices, and automatic touch fallback.

## Project Structure

```text
.
├── index.html       # Semantic layout, chapter navigation, and folio reader modal
├── styles.css       # Layered depth-of-field backdrop, glassmorphism, custom cursor
├── app.js           # Procedural Canvas 2D engine (branches, flora, folios, koi pond)
├── bg-forest.jpg    # Chapter I atmospheric environment plate
├── bg-archive.jpg   # Chapter II atmospheric environment plate
├── bg-pond.jpg      # Chapter III atmospheric environment plate
└── CNAME            # Custom domain configuration (lianglive.com)
```

## Run Locally

No build step required — serve the directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Contact

- Website: [https://lianglive.com](https://lianglive.com)
- X (Twitter): [@fuluncode](https://x.com/fuluncode)
- Email: `bu@lianglive.com`

## License

Released under the [MIT License](./LICENSE).
