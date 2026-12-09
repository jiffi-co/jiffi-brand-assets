# From brand book to product

The brand repository (jiffi-brand-assets, last changed 20 April 2026) is a strong marketing kit: the palette, two typefaces, playful and professional modes, the wordmark, Chaos and Clarity, and the voice. It was made for the website, proposals and slides. Read as a product system it leaves gaps, and a few of its values fail when people work in them all day. This page records what the product keeps, what it changes and why, so nobody "fixes" a product back to the brand book.

## What carries straight over

- Navy, Jiffi blue, yellow, off-white and the blue and yellow tints, as the `brand-*` tokens.
- Simula for the one big moment on a screen, Satoshi for everything else, tight tracking on headings.
- Professional mode (navy with Blue Tint 3 text, 14.9:1) becomes the rail. Playful mode (blue with navy) becomes the brand moments: the Ask button, first run, a finish.
- Chaos and Clarity, always yellow with navy outlines, never recoloured.
- The voice: plain-speaking, problem-poking, quick to the point, warm, with the same banned words.

## Colour

| The brand book | The product | Why |
| --- | --- | --- |
| Jiffi blue for buttons, accents and links | Blue is the `brand` button with navy text, `series-1`, `selected-line` and illustration. The primary is navy (blue in dark). Links are `link`. | White on Jiffi blue, and blue text on white, are both 2.75:1 |
| Yellow for highlights and illustration | `highlight` means "needs you": counts, the Needs you badge, search matches. Warnings are amber. | A product needs a warning colour, and two yellows would blur "look here" with "heads up". Yellow on white is 1.12:1, so it is never text. |
| Professional mode keeps `--jiffi-text-muted` #4A4366 and `--jiffi-border-strong` navy | The rail has its own tokens: `rail-text`, `rail-muted` 5.5:1, `rail-line` | On navy, that muted text is 2.06:1, the strong border is 1.00:1 (invisible) and the mode's border is 1.31:1 |
| Playful mode keeps the same muted text | Playful mode is for brand moments, never data | Muted text on blue is 3.34:1 |
| `--jiffi-border` #E2E2EA | `line` (hairlines) and `line-control` (3.7:1, inputs and controls) | #E2E2EA is 1.29:1 on white: fine for a divider, invisible as the edge of an input |
| Card shadow `rgba(0, 0, 0, 0.10)` | Navy-tinted shadows in light, deeper ones in dark | Black shadows look grey and dirty against a navy-based palette |
| No status colours | `success`, `warning`, `danger`, `info`, `ai`, each with text, surface, solid and line, checked in both themes | Products have states |
| No chart colours | Six series from the palette (blue, darkened yellow, peppermint as teal, lavender as violet, coral, sky), checked for colour-blind separation | Charts need more than one hue that reads as a mark |
| One theme per mode | Light and dark are full themes; dark gives the brand button Blue Tint 3 so it never matches the blue primary | People work at night and on wall displays |

## Type

| The brand book | The product | Why |
| --- | --- | --- |
| Marketing scale: display 64, h1 48, h2 36, h3 28, h4 22, body 16 | Hero 48, display 36, title 26, then Satoshi 20, 16 and 14, with 14 as the body size | Working screens are dense; the website scale gives a dashboard three shouting headings |
| -1% tracking on everything | Tight on display and headings, 0 on body text and anything 13px or smaller, +6% on uppercase labels | Small Satoshi tightened at -1% starts to smudge |
| Card titles in Simula (`components/Card.tsx`) | One Simula moment per screen; cards use Satoshi Bold | Simula has one weight, old-style figures and a zero that reads as an O |
| No guidance on figures | Satoshi with tabular figures for every number | Columns of numbers have to line up |
| `fonts.css` loads ten static Satoshi files, and Simula as OTF and TTF only | One variable Satoshi woff2 and one Simula woff2 | Three files instead of eleven, and modern compression for Simula |

## Shape, space and marks

| The brand book | The product | Why |
| --- | --- | --- |
| "Gentle rounded corners, not pill-shaped", with pill-shaped CTAs | If it is a pill, you can press it: buttons, chips, segmented controls and switches. Everything else takes the gentle radii. | Shape becomes a signal people can learn |
| Spacing scale where `space-5` is 24px and `space-6` is 32px | A 4px scale aligned with Tailwind (`space-5` is 20px), so `p-5` in code is `space-5` in a design | Never mix the brand's spacing names into product code |
| Wordmark SVGs with the clear space inside the viewBox | Product UI uses tight copies (`starter/public/brand/`) and keeps clear space in the layout | Otherwise a 20px logo has 9px letters |
| No icon guidance | Lucide only, 2px stroke, set sizes per context | Products need icons; one set keeps them consistent |

## Words

| The brand book | The product | Why |
| --- | --- | --- |
| Spell out one to nine | Digits in the interface; the brand rule stays for emails, docs and long help text | People scan interfaces |
| The banned-word list in `brand/voice.md` includes "streamline (as a verb)"; shorter summaries of the voice leave it out | The product list includes it, plus product words: seamless, robust, intuitive, easy, simply, oops, "Something went wrong", "Submit" | One list, used everywhere |
| Copy formula: name the chaos, validate, the fix, how, the call to action | On screen it compresses to three beats: what is happening, what it means, what to do | People are mid-task |

## Code

- The brand repo ships a Tailwind CSS 3 preset (`tokens/tailwind.preset.ts`). Tailwind 4 is configured in CSS, so the product's theme is generated from `tokens.json` instead (`starter/app/globals.css`).
- Its React components (Button, Card, Hero, Nav, Footer, CTASection) are marketing components. Don't import them into a product; use the starter.

## The 3D characters

The jiffi-chaos-clarity-3d collection renders Chaos and Clarity as stills, faces from 16 to 1024px, app icons and live scenes (the Clarity Setup pack and the star-jump loader). The product uses the stills everywhere and the live scenes only for first run, a long job people watch, and a finish worth marking. The budgets that keep them light (under 2 MB and 60,000 triangles per character, the device pixel ratio capped at 1.75, Three.js pinned at 0.183.2, client-only lazy loading, the still under reduced motion) are in Chaos and Clarity in the product.

## Worth fixing in the brand repo

For whoever owns the brand files, in order of how much they would help:

1. Professional-mode muted text and borders (2.06:1 and 1.00:1 on navy).
2. A Simula woff2, and Satoshi as one variable file.
3. Tight-viewBox wordmark files alongside the clear-space ones.
4. A Tailwind 4 theme, or a pointer to this system for product work.
5. Status and chart colours, figures and icon guidance, or a pointer here.
6. One banned-word list.
