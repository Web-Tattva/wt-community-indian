# wt-community-indian

Web Tattva foundation template for the **Temples, NGOs, Community & Events** family in the **Indian Traditional** style (demo: *Shri Padmanabha Seva Mandir*, Sadashiv Peth, Pune).

Built from [wt-base](https://github.com/Web-Tattva/wt-base) with Next.js 16 (App Router, static export), React 19, TypeScript strict, Tailwind CSS 4, and shadcn/ui.

## Key Features

- **Indian Traditional style:** mandala line-draw hero and rangoli dividers (GSAP stroke draw, lazy-loaded through `HeavyEffect`, off in lite mode and with reduced motion), festive presets (`sindoor`, `peacock`, `saffron`), Devanagari-friendly font pairings.
- **Family blocks:** aarti timings card, festival countdown, donation progress bars, impact counters, YouTube live block (click-to-load, local poster), volunteer CTA.
- **Pages:** Home, About, Causes/Sevas (+ detail), Donate (monthly toggle, presets, PAN for 80G, mock payment, receipt), Events (list + calendar, detail, RSVP/pass), Timings, Gallery, Live, Volunteer, Reports, FAQ, Contact, legal.
- **100% JSON-driven:** all copy and section order in `content/*.json` and `data/*.json`, validated by zod.

## Screenshots

### Desktop (1440×900)
![Desktop view](docs/screenshots/desktop.png)

### Mobile (360×800)
![Mobile view](docs/screenshots/mobile.png)

### Key interaction (seva / 80G donate flow)
![Donate interaction](docs/screenshots/interaction.png)

## Quick Start

```bash
pnpm install
pnpm check
pnpm build
pnpm preview
```

See [CLAUDE.md](CLAUDE.md) for the architecture, section registry, presets and niche adaptation guide, and [docs/CREDITS.md](docs/CREDITS.md) for media attribution.
