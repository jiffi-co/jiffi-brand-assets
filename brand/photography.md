# Jiffi photography

The image library shipped in `imagery/` splits into two photographic universes. Pick the right one based on what the surface is doing.

| Universe | Use for | Never use for |
| --- | --- | --- |
| **Team photography** | Proving humans do the work. About pages, team sections, case-study proof moments, sales decks. | Problem-framing. Never open a page by showing our team, it makes us the story instead of the client. |
| **Editorial / surreal stock** | Naming the chaos. Hero images on solution pages, CTAs, anywhere you're setting a vibe. | Team sections. Substituting an editorial shot where a real team photo belongs makes the page feel stock-y. |

Every image exists in two formats in the same folder:

- `.avif` — the master, small and sharp. Default for modern web surfaces.
- `.jpg` — a fallback for AI tools, Figma imports, PPTX, or anything that doesn't read AVIF.

Both are ~1600px on the long edge, so they work for web heroes, proposal covers, and 16:9 slides without upscaling.

---

## Team photography

Real Jiffi people, shot with a consistent visual language:

- **Palette** — off-white walls, pale grey concrete floor, muted light.
- **Uniform** — white Jiffi tee with the blue wordmark, jeans or dark trousers, sneakers or boots.
- **Mood** — relaxed, candid-feeling, warmth. Laughing mid-conversation, not looking at the camera on the beat.
- **Never** — stiff corporate portraits, conference-hall backdrops, stock smiling.

### Headshots (`imagery/team/headshots/`)

Single-person, waist-up, off-white backdrop, white Jiffi tee, warm natural smile. Fourteen headshots, one per file, named by first name:

`adrian`, `april`, `cameron`, `dan`, `deb`, `derrick`, `edlyn`, `harry`, `jake`, `jeevika`, `joseph`, `nick`, `paige`, `santino`.

**Use when:** team rosters, "Meet the clarity makers" sections, proposal team slides, email signatures. Always show the person's name and role below.

**Don't:** crop into a circle that loses the white Jiffi tee. The wordmark on the tee is part of what makes these brand-consistent.

### Group shots (`imagery/team/group/`)

Wide team shots on the signature couch in the warehouse studio, or on location:

- `about-hero-wide.avif` — full team on one couch, panoramic crop. The hero-bar image.
- `home-default.avif` — same team, standing/sitting around the couch, looser composition.
- `home-mobile.avif` — the same moment cropped portrait for mobile.
- `couch-group-01.avif`, `couch-group-02.avif` — two variants of the full team on and around the couch in white tees.
- `standing-group.avif` — team stood behind/around the couch, more formal grouping.
- `beach.avif` — full team at a rock pool, a more personal family moment (includes partners and kids).

**Use when:** about pages, case-study "who's on this engagement" sections, proposal team slides, "we're fun, we're real" moments.

**Pair with copy like:** "Heads up, we're coming to your Christmas party." "Meet team Jiffi." "Behind every project is a team of curious, driven problem-solvers on a mission to build tech that actually works."

### At-work shots (`imagery/team/at-work/`)

Jiffi people in their natural habitat: in the machine, heads down, making things work.

- `coding-pair-wide.avif`, `coding-pair-close.avif` — two team members coding side-by-side at laptop + external monitors, orange cable detail.
- `pair-at-desk.avif` — one standing advising, one sitting at keyboard. Embedded partnership in one frame.
- `office-candid.avif` — three people in the Jiffi office, one clearly cracking a joke, whiteboards in the background.

**Use when:** "In the machine" / four-pillars moments, process pages, case studies, "this is what embedded looks like" sections.

### Candid (`imagery/team/candid/`)

- `founders-laughing.avif` — Jake and Joseph on the couch, mid-laugh. Warmth and partnership in one frame.

**Use for:** founder stories, partnership messaging, softer moments in decks.

### Detail (`imagery/team/detail/`)

- `tee-wordmark-closeup.avif` — macro of the Jiffi wordmark on the white tee.

**Use for:** merch pages, brand-story moments, divider strips between content sections.

---

## Editorial / surreal stock (`imagery/editorial/`)

Stylised, colourful, slightly retro, often ambiguous. These images sit at the top of solution pages to name the chaos of that domain with a visual metaphor rather than a literal illustration.

They lean into **"the search for clarity among the surreal"**. Hands, props, warm tones, vintage tech, unexpected compositions. Never stock-y handshakes or stiff boardroom shots.

### Per-service imagery (`imagery/editorial/by-service/<service>/`)

Each service has the same three slots:

- `header-desktop.avif/.jpg` — wide landscape, for the top-of-page hero.
- `header-mobile.avif/.jpg` — portrait or square crop for mobile, or a complementary frame.
- `cta.avif/.jpg` — a second editorial image for the closing CTA section.

A few services also have a `footer.avif/.jpg` where the page revisits the theme near the end.

**Service -> visual metaphor index:**

| Service folder | What the image shows | Why it reads |
| --- | --- | --- |
| `payroll` | Retro printing calculator, handwritten ledgers, reading glasses, coffee stains. | "Payroll by hand, receipts everywhere." The chaos before clean systems. |
| `workforce-time` | Cork pegboard, alarm clock, water mid-splash on a coaster, an apple. | Time, routines, and the mess that surrounds them. |
| `automation` | Woman face-down, exhausted, on a stack of books and folders with an open laptop. | Manual-work overwhelm. The exact feeling automation removes. |
| `migration` | Two hands, two checkerboard phones connected by a white cable over a yellow table, oranges, dessert plates. | Handover, transfer, connection between systems. |
| `ai` | Woman in lime green, lying on a patterned rug, typing on a laptop, warm afternoon light. | Modern, casual, exploratory relationship with AI. |
| `cx-support` | Surreal portrait, red bob, pale green telephone cords wrapped around head and neck. | Tangled in comms. The chaos of fragmented support. |
| `product-launch` | Person in a blue sheet mid-jump off a white sand dune, arms up. | Literal launch. Leap, lift, momentum. |
| `strategy-workshops` | Archery target with arrows mid-flight. | Strategic aim. Getting close to the bullseye. |
| `supply-chain` | Ice pole in plastic packaging on a green conveyor belt (header), multiple poles coming off the line (footer). | Real production, real manufacture. Jiffi for real operations. |
| `hr-tech` | Beekeeper in hooded suit tending hives at dusk in a mustard field. | Tending the colony. Managing people systems with care. |
| `fractional-leadership` | NASA-era mission-control console, bright red rotary phone on the desk, "Flight Director" sign. | Command and control. Senior leadership at the dashboard. |
| `systems-audit` | Top-down shot of hands sketching wireframes and process maps, sticky notes everywhere (header). Closer crop of the same scene (footer). | Deep-dive mapping. The "as-is" audit in action. |
| `enterprise-tools` | Top-down shot of hands on a MacBook keyboard, rings, coffee, mouse, pink notebook. | Working with enterprise tools, warm lighting, human hands. |
| `tech-modernisation` | Woman in metallic blue jumpsuit and green boots on a yellow sofa, laptop, pink and mint retro phones. | Old tech meeting new. The generational upgrade moment. |

### Generic (`imagery/editorial/generic/`)

Cross-cutting editorial images usable anywhere.

- `burnout-cta.avif/.jpg` — person slumped in a tan leather chair, laptop covering their face, burnt-orange room, plant. Universal "I'm exhausted by this" CTA opener.
- `reaching-hand.jpg` — a hand emerging from a golden wheat field against a pale sky. Ambiguous "help!" or "reach out" metaphor.

Use `burnout-cta` when the page is about solving an overwhelmed state. Use `reaching-hand` for "get in touch" moments with a slightly softer, less urgent tone.

---

## Pairing rules

A solution page typically uses **one editorial hero** plus **one team photo** further down, never two editorial images in a row without team relief. The rhythm is:

1. **Hero** — editorial image names the chaos.
2. **"We provide radical clarity"** copy.
3. **Team photo** proves humans do the work (from `team/group/` or `team/at-work/`).
4. **Service details** — text or illustrations, no stock.
5. **CTA** — second editorial image reinforces the mood.

Never open a page with a team photo. That makes us the story instead of the client. The chaos always comes first.

## Licensing notes

- **Team photography** is Jiffi's own. Used freely across Jiffi surfaces.
- **Editorial stock** came with the webflow build and licensed to Jiffi for web use. Treat as Jiffi-licensed. If a downstream use is in doubt (public print campaign, paid media on third-party platforms), check with Paige before running with it.
- **`reaching-hand.jpg`** is by Daniel Jensen on Unsplash (Unsplash Licence, free for commercial use). Credit if the context makes it natural, not required.

## Filenames to use in product code

```ts
// Team
"imagery/team/headshots/jake.avif"
"imagery/team/group/about-hero-wide.avif"
"imagery/team/at-work/coding-pair-wide.avif"

// Editorial
"imagery/editorial/by-service/payroll/header-desktop.avif"
"imagery/editorial/by-service/payroll/cta.avif"
"imagery/editorial/generic/burnout-cta.avif"
```

AVIF is the default. Fall back to `.jpg` only when the rendering tool doesn't support AVIF.
