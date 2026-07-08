# M. Irfan Rangganata — Portfolio

A luxurious dark portfolio for [Rangga Casper](https://github.com/RanggaCasper), built with **Nuxt 3**, **Tailwind CSS**, and a dependency-free **WebGL shader** background (domain-warped fBm "liquid gold silk").

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site → .output/public (deploy anywhere)
```

## Where the content lives

Everything editable is in **[data/profile.ts](data/profile.ts)** — bio, stats, tech stack, projects, socials, certifications.

### Data sources & placeholders

- **GitHub** (profile, README, repos, avatar): retrieved successfully. Avatar saved at `public/images/avatar.jpg` — replace with a real photo if preferred.
- **LinkedIn**: not publicly scrapable (returns HTTP 999), so the **Certifications section uses placeholders**. Edit the `certifications` array in `data/profile.ts` with the real entries.
- **Project descriptions**: one-liners inferred from repo names/languages — refine to taste.

## Design system

- Palette: charcoal ink `#0b0a08`, bronze `#6b4f2a`, champagne `#c9a86a`, ivory `#f3e5c3` — no purple, no neon gradients.
- Type: Fraunces (display serif) · Instrument Sans (body) · JetBrains Mono (labels).
- Animation: WebGL shader hero (mouse-reactive, respects `prefers-reduced-motion`, pauses when tab hidden), line-mask hero reveals, `v-reveal` scroll reveals, dual marquees, animated counters, filmic grain overlay.
