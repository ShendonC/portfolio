# Portfolio — Luiz Otavio Brito Freixo

Bilingual (PT/EN) audiovisual & creative engineering portfolio built with **zero build step, zero npm runtime dependencies, and pure HTML, CSS, and JavaScript**, served as static assets on Cloudflare Workers.

**Live:** [portfolio.luizfreixo.workers.dev](https://portfolio.luizfreixo.workers.dev)

---

## Technical Highlights

- **Section-Driven Color Grading (`@property` + `oklab`):** Each section owns a calibrated SMPTE 75% reference color (`#B410B4`, `#10B410`, `#10B4B4`, `#B41010`). Registering `--sig` and `--base` via `@property ... syntax: '<color>'` allows smooth 1.1s CSS transitions across every surface derived with `color-mix(in oklab, ...)`, maintaining a measured **5.82:1** contrast floor across all five sections.
- **Calibrated BT.601 Vectorscope:** The floating vectorscope positions the six SMPTE 75% targets using true composite chroma phase (**BT.601 luma with U/V composite scaling 0.493 / 0.877**), reproducing the classic graticule within **0.34 deg** maximum error against catalog reference angles (compared to >9 deg error with digital Cb/Cr).
- **Blur-Free Animated Backdrop:** Ambient color washes behind the glass frame use pre-softened radial gradients animated via `scale` + `translate` rather than `backdrop-filter` on an 8,000px scrolling container, eliminating per-frame compositor re-blur overhead on mobile and integrated GPUs.
- **Zero-Weight Video Facades:** YouTube embeds render lightweight thumbnails until clicked, with single-active-player coordination (`fecharOutros()`) so only one video plays at a time.
- **Self-Hosted Subsetted Variable Fonts:** `Archivo` and `Martian Mono` variable WOFF2 subsets (~140 KB total) served locally with zero third-party font requests.
- **Zero-Backend Language Detection:** Automatically selects PT or EN from browser timezone (`Intl.DateTimeFormat`) with persistent manual toggle.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── index.html          # Semantic bilingual shell, OpenGraph & JSON-LD
│   ├── estilo.css          # @property color-mix grading, responsive layout & scope styles
│   ├── site.js             # DOM builder, vectorscope math, player facade & PT/EN switcher
│   ├── dados.js            # Structured bilingual portfolio data (projects, reel, bio, skills)
│   ├── fontes/             # Self-hosted Archivo & Martian Mono variable WOFF2 subsets
│   └── midia/              # Local cover art, portrait & downloadable CV PDF
├── wrangler.toml           # Cloudflare Workers static assets configuration
└── README.md
```

---

## Local Preview & Deployment

Requires [Node.js LTS](https://nodejs.org) and Wrangler (Cloudflare CLI):

```bash
# Local static preview
npx wrangler dev

# Syntax check
node --check public/dados.js
node --check public/site.js

# Deploy to Cloudflare Workers
npx wrangler deploy
```
