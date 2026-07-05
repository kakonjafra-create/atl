# Atlas Labs — ATL Website

Premium, enterprise-grade single-page site. Next.js 15 · React 19 · TypeScript · TailwindCSS · Framer Motion. Netlify-ready.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Swapping in your own brand assets

Everything brand-related lives in two places:

1. **`/public/brand/`** — replace `logo.svg` and `coin.svg` with your own files.
   The current files are original placeholders. A square logo and a square,
   transparent-background coin render (PNG or SVG, ≥1024px) work best.
   If your files use different names/formats, just update the paths in step 2.
2. **`/lib/brand.ts`** — name, ticker, tagline, production URL, socials, and
   the asset paths. Every component reads from this file, so nothing else
   needs to change. The logo automatically flows to the navigation, footer,
   loading screen, favicon, and OG metadata; the coin flows to the hero,
   token section, and CTA artwork.

> Only use assets you own or are licensed to use. Do not use another
> company's trademarks or logos.

The coin artwork is never redrawn by the site — the exact image you provide
is rendered as-is, with lighting, float, and rotation applied around it.

## Deploying to Netlify

The repo includes `netlify.toml` configured for the official Next.js runtime.

1. Push to GitHub/GitLab.
2. In Netlify: **Add new site → Import from Git**.
3. Build command `npm run build` and the plugin are picked up automatically.

## Structure

```
app/            layout (fonts, SEO, favicon) + page
components/     Nav, Loader, Hero, About, Ecosystem, TokenSection,
                Roadmap (interactive), Tokenomics (animated donut),
                AISection, Security, CTA (newsletter), Footer,
                Coin, Particles, Reveal
lib/brand.ts    single source of truth for branding
public/brand/   logo + coin assets
```

## Accessibility & performance notes

- `prefers-reduced-motion` disables the coin spin, particles animation, and
  entrance transitions.
- Keyboard focus states are visible throughout.
- Particles are canvas-based, capped, and DPR-limited to stay smooth.

## Content note

All statistics, roadmap items, allocations, and claims on the page are
placeholder copy. Replace them with your project's real, accurate details
before publishing — especially audit, custody, and compliance claims.
