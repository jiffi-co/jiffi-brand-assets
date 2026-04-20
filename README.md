# Jiffi brand assets

The complete Jiffi design system, in code. Colours, typography, logos, illustrations, fonts, components, and brand voice, all in one repo.

This is the **primary input for any AI design tool** that needs to build something on-brand for Jiffi. Point Claude Design, V0, Cursor, Figma Make, or any similar tool at this repo and you get the full brand back.

**Tagline:** Tech specialists. Clarity makers.
**Proposition:** We make it make sense.
**Website:** https://www.jiffi.co

## What's in here

```
jiffi-brand-assets/
├── README.md              ← You are here. Gateway for humans.
├── CLAUDE.md              ← Instructions for AI agents. Read this first if you're an LLM.
├── AGENTS.md              ← Symlink-equivalent of CLAUDE.md for non-Claude agents.
├── LICENSE                ← Licensing terms for the repo and the fonts.
│
├── tokens/                ← Design tokens in four formats
│   ├── tokens.json        ← W3C DTCG format (source of truth)
│   ├── tokens.css         ← CSS custom properties (--jiffi-navy, etc.)
│   ├── tokens.ts          ← Typed TypeScript exports
│   └── tailwind.preset.ts ← Tailwind v3 preset (drop-in)
│
├── fonts/                 ← Brand typefaces
│   ├── satoshi/           ← woff2 / woff / ttf + Fontshare licence
│   ├── simula/            ← otf + ttf (licensed for Jiffi use)
│   └── fonts.css          ← Unified @font-face rules
│
├── logo/                  ← Jiffi wordmark, all colour variants
│   ├── svg/               ← 7 colours as inline-editable SVG
│   └── png/               ← Same 7 colours as raster fallback
│
├── characters/            ← Chaos and Clarity mascots
│   ├── svg/
│   └── png/
│
├── illustrations/         ← Scene illustrations
│   ├── playful/           ← Bright, animated, for casual contexts
│   └── professional/      ← Restrained, for enterprise contexts
│
├── imagery/               ← Photography
│   ├── team/              ← Real Jiffi team: headshots, group shots, at-work candids
│   └── editorial/         ← Surreal/retro stock, one visual metaphor per service page
│
├── components/            ← Reference React + Tailwind components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Logo.tsx
│   ├── Hero.tsx
│   ├── CTASection.tsx
│   ├── Footer.tsx
│   ├── Nav.tsx
│   └── Character.tsx
│
├── examples/              ← Full-page examples showing the brand in action
│   ├── landing/           ← Landing page TSX
│   ├── proposal/          ← Playful + professional proposal covers
│   └── slides/            ← 16:9 title and content slides
│
├── styles/
│   └── globals.css        ← Minimal reset and brand typography defaults
│
└── brand/                 ← Brand knowledge as markdown
    ├── overview.md        ← Who Jiffi is, in one read
    ├── voice.md           ← Tone, principles, do's and don'ts
    ├── visual-system.md   ← Colour, typography, shapes, logo usage
    ├── messaging.md       ← Headlines, CTAs, copy patterns, approved copy
    ├── photography.md     ← Team vs editorial, per-service metaphor index, pairing rules
    ├── services.md        ← Service lines and positioning
    └── team.md            ← Leadership and team framing
```

## Quick start

### Link this repo to Claude Design (or any AI design tool)

Paste `https://github.com/jiffi-co/jiffi-brand-assets` into the GitHub field on the tool's setup screen. Everything in this repo is fair game, the tool should find what it needs.

### Use the design tokens in your own project

Pick whichever format suits your stack:

```ts
// TypeScript / React
import { jiffi } from "@jiffi/brand-assets/tokens/tokens";
const bg = jiffi.color.blue; // "#599CFF"
```

```css
/* CSS custom properties */
@import "@jiffi/brand-assets/tokens/tokens.css";

.hero {
  background: var(--jiffi-navy);
  color: var(--jiffi-blue-tint-3);
  font-family: var(--jiffi-font-serif);
}
```

```ts
// Tailwind CSS v3
import jiffiPreset from "@jiffi/brand-assets/tokens/tailwind.preset";
export default { presets: [jiffiPreset], content: ["./src/**/*.{ts,tsx}"] };
```

### Load the brand fonts

Import `fonts.css` in your root layout (after copying `fonts/` into your public directory):

```html
<link rel="stylesheet" href="/fonts/fonts.css" />
```

Then reference by family name: `font-family: "Simula", serif;` for headings, `font-family: "Satoshi", sans-serif;` for body.

### Use the reference components

```tsx
import { Hero } from "@jiffi/brand-assets/components/Hero";
import { Button } from "@jiffi/brand-assets/components/Button";

export default function Home() {
  return (
    <Hero
      heading="Chaos out. Clarity in."
      sub="The tech agency that actually fixes things."
      cta={{ label: "Book a clarity call", href: "/book" }}
    />
  );
}
```

## Non-negotiable brand rules

These are hard rules. Read them before you build anything branded.

- **Yellow is never text.** Highlights, illustration fills, accent shapes, fine. Never text.
- **Australian English everywhere.** Colour, organisation, behaviour, analyse, centre, licence (noun).
- **No em dashes.** Use commas, periods, or parentheses.
- **Never recreate the logo.** Use the supplied SVG or PNG files from `logo/`.
- **Characters are always yellow.** Never recolour Chaos or Clarity. Never flip, rotate, or stretch.
- **One mode per surface.** Playful (blue bg + navy text) or Professional (navy bg + Blue Tint 3 text). Don't mix.
- **Pill shapes are for CTAs only.** Everything else uses gentle rounded corners (md / lg / xl radius tokens).

Full guidelines are in `brand/voice.md` and `brand/visual-system.md`.

## Credits

- Brand by [Born](https://born.agency/), September 2025.
- Website by smallmade.
- Satoshi typeface by Deni Anggara / Indian Type Foundry (Fontshare free licence).
- Simula typeface by Mass-Driver (commercial licence, authorised for Jiffi use).

## Repo meta

Maintained by the Jiffi team. See `brand/team.md` for who's who.

Questions or corrections: open an issue or ping hello@jiffi.co.
