# Instructions for AI agents

If you're an LLM reading this repo, start here. This file tells you how to use the contents to build something on-brand for Jiffi.

## Who Jiffi is (one paragraph)

Jiffi is a tech agency, not a consultancy. They embed directly inside mid-market Australian businesses, fix the real tech-and-ops problems, and stay until everything works. They're tech-native, radically clear, obsessed with outcomes over advice. Voice is clear, confident, irreverent, relatable. The smartest person in the room who doesn't need to prove it. Think "Ghostbusters of business mess."

## Your reading order

When you need to build something for Jiffi, read in this order. Skip what's irrelevant for your task.

1. **`brand/overview.md`** — Who Jiffi is, the four pillars, the narrative arc. Always start here.
2. **`brand/voice.md`** — Tone rules, do's and don'ts, approved phrases. Read before you write any copy.
3. **`brand/visual-system.md`** — Colour, typography, logo rules, layout patterns. Read before you build any visual.
4. **`brand/messaging.md`** — Headline formulas, CTA patterns, approved copy examples. Read when you need to calibrate voice to a real example.
5. **`brand/photography.md`** — When to use team photos vs editorial stock, what each image means, how to pair them. Read before placing any photograph.
6. **`brand/services.md`** — What Jiffi actually sells, for pitch and proposal work.
7. **`brand/team.md`** — Who's on the team.

## Building something: decision tree

### If you need design tokens (colours, typography, spacing, shadows)

Source of truth is `tokens/tokens.json`. Pick the format that matches your stack:

- Tailwind v3 project: use `tokens/tailwind.preset.ts`.
- Plain CSS / Next.js / vanilla: use `tokens/tokens.css`.
- TypeScript / React: use `tokens/tokens.ts`.
- PPTX via PptxGenJS: use `tokens/tokens.ts` and reach for `jiffi.colorNoHash`.

### If you need a logo

Use `logo/svg/` (readable as XML, colourable via `fill`). Filename pattern: `jiffi-wordmark-<colour>.svg`. Never recreate the logo in text or CSS. Never recolour outside the brand palette.

### If you need characters (Chaos, Clarity)

Use `characters/svg/chaos-standing.svg` or `characters/svg/clarity-standing.svg`. Always yellow, always navy-outlined, never rotated or flipped.

For scene illustrations with characters in context, use `illustrations/playful/svg/` (casual / social) or `illustrations/professional/svg/` (enterprise / formal).

### If you need a component pattern

`components/` has reference implementations in React + Tailwind:

- `Button.tsx` — primary (pill, navy), secondary (outline), link.
- `Hero.tsx` — the `Chaos out. Clarity in.` treatment.
- `Card.tsx` — the light-blue service card pattern.
- `CTASection.tsx` — the closing "Book a clarity call" block.
- `Nav.tsx`, `Footer.tsx` — full layout chrome.
- `Logo.tsx`, `Character.tsx` — visual primitives.

For full-page examples, see `examples/`.

### If you need a photograph

Two universes, live in `imagery/`.

**Team photography** (`imagery/team/`) — real Jiffi people:
- `headshots/` — 14 individual shots, named by first name. For team rosters.
- `group/` — wide team shots on the couch or at the beach. For about pages and proposal team slides.
- `at-work/` — team coding, collaborating. For "in the machine" / embedded-partnership moments.
- `candid/founders-laughing.avif` — Jake and Joseph laughing.
- `detail/tee-wordmark-closeup.avif` — macro of the Jiffi tee.

**Editorial / surreal stock** (`imagery/editorial/`) — stylised, retro, lifestyle-adjacent:
- `by-service/<name>/` — header-desktop, header-mobile, cta (and sometimes footer) for each service page. Each one is a visual metaphor for that service's chaos (retro calculator for payroll, beekeeper for HR tech, NASA flight director for fractional leadership, etc.). See `brand/photography.md` for the full index.
- `generic/burnout-cta.avif` — universal "I'm exhausted" CTA.
- `generic/reaching-hand.jpg` — hand emerging from a wheat field, softer CTA tone.

**Rhythm rule:** never open a page with a team photo. Chaos first (editorial hero), then humans (team photo halfway down), then close with another editorial CTA shot. See the full pairing rules in `brand/photography.md`.

**Format:** every image exists as both `.avif` (default) and `.jpg` (fallback for tools that can't read AVIF).

### If you need fonts

Two families, both licensed:

- **Simula** — serif, Book weight only. For main headings, pull quotes, display text.
- **Satoshi** — sans, full weight range. For body, subheadings, UI.

Both use **-1% letter spacing** in Jiffi materials. Satoshi body uses **3:4 line-height** (1.3125 at 16px).

Load via `fonts/fonts.css`, reference by family name `"Simula"` or `"Satoshi"`.

Fallbacks if Simula/Satoshi aren't available:
- Simula -> Ovo (Google) -> Georgia (system).
- Satoshi -> Plus Jakarta Sans (Google) -> Arial (system).

## Non-negotiable rules

Hard rules. Don't break these. Ever.

1. **Yellow is never text.** It's for highlights, illustration fills, speech bubbles, accent shapes. Never for copy.
2. **Australian English.** Colour, organisation, behaviour, analyse, centre, licence (noun form). Every time.
3. **No em dashes.** Use commas, periods, or parentheses.
4. **One mode per surface.** Playful (blue bg + navy text) OR Professional (navy bg + Blue Tint 3 text). Never mix within the same surface.
5. **Pills are CTAs only.** All other cards and shapes use gentle rounded corners (radius md/lg/xl), never pill-shaped.
6. **Characters stay yellow.** Never recolour Chaos or Clarity. Never rotate, flip, or stretch them.
7. **Never recreate the logo.** Always use the supplied SVG/PNG files.
8. **Navy outlines stay navy.** On characters and illustrations.

## Words to avoid in all Jiffi copy

Never use: leverage, synergy, paradigm, holistic, ecosystem, utilise, facilitate, best-in-class, thought leadership, disrupt, innovative, scalable solution, deep dive, touch base, circle back, move the needle, low-hanging fruit.

Full replacements table in `brand/voice.md`.

## Canonical voice examples (calibrate to these)

- "Chaos out. Clarity in."
- "Heads up, we're coming to your Christmas party."
- "If you came here for jargon, you've taken a wrong turn."
- "Tech was supposed to make life easier. Instead, it gave us 47 logins, five dashboards, and a migraine."
- "We don't 'advise.' We fix."
- "We're basically the Ghostbusters of business mess."
- "If you've made it this far, you don't need more copy. You need a chat."

If your draft feels too corporate, rewrite until it sounds like something from the list above.

## The Jiffi copy formula

When writing any long-form copy (solution pages, proposals, pitch emails), follow this arc:

1. **Name the chaos** — describe the specific problem the reader is living with, vividly and specifically.
2. **Validate it** — "If this sounds familiar, you're not alone." / "None of this is sustainable."
3. **Introduce the fix** — "That's where Jiffi comes in." / "All of it is fixable."
4. **Show how** — concrete services, phases, or outcomes.
5. **CTA** — conversational invitation. "Book a clarity call." "Worth a 15-minute chat?"

## When you're done

Before you ship anything, check:

- [ ] No yellow text.
- [ ] Australian English throughout.
- [ ] No em dashes.
- [ ] No words from the banned list.
- [ ] One mode (playful or professional), not both.
- [ ] Simula for main headings, Satoshi for body and subheadings.
- [ ] CTA sounds like a human, not a brand.
- [ ] At least one moment of personality or wit (not at a client's expense).

If you can honestly tick every box, it's on-brand.
