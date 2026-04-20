# Jiffi visual system

Complete visual specification. Token files (`../tokens/`) are the source of truth for values. This doc explains how to use them.

## Colour palette

### Primary palette

| Name | Hex | RGB | CMYK | PMS | Use |
| --- | --- | --- | --- | --- | --- |
| Navy | #0F063C | 15 / 6 / 60 | 98/97/38/55 | 2766C / 2766U | Primary dark. Headlines, text on light BGs, dark slide BGs |
| Blue (Cornflower) | #599CFF | 89 / 156 / 255 | 59/34/0/0 | 279C / 279U | Primary bright. Hero colour, section BGs, accents, buttons |
| Yellow | #FFF58A | 255 / 245 / 138 | 2/0/56/0 | 601C / 3935U | Highlight, illustration fill, accent. NEVER for text |
| Off-white | #F4F4F4 | 244 / 244 / 244 | 3/2/2/0 | - | Light backgrounds, card fills |
| White | #FFFFFF | 255 / 255 / 255 | 0/0/0/0 | - | Clean backgrounds, text on dark BGs |

### Blue tints

| Name | Hex | Use |
| --- | --- | --- |
| Blue Tint 1 | #82B5FF | Lighter accent, secondary BGs |
| Blue Tint 2 | #ACCDFF | Subtle BGs, sidebar panels |
| Blue Tint 3 | #D5E6FF | Very light BG, text on navy in professional mode |

### Yellow tints

| Name | Hex | Use |
| --- | --- | --- |
| Yellow Tint 1 | #FFF8A7 | Softer highlight |
| Yellow Tint 2 | #FFFAC4 | Very subtle highlight |
| Yellow Tint 3 | #FFFDE2 | Near-white warm tint |

### Additional

| Name | Hex | Use |
| --- | --- | --- |
| Coal | #171717 | Secondary dark, merchandise and print only when navy isn't viable |
| Peppermint | #9EF2BC | Illustrations only |
| Lavender | #D3C2FF | Illustrations only |

## WCAG-safe pairings

**Safe text/background combinations:**
- Navy text on Blue, Blue 1/2/3, Yellow, Yellow 1/2/3, Off-white, White.
- Coal text on Blue 1/2/3, Yellow, Yellow 1/2/3, Off-white, White.
- White text on Navy, Coal.
- Off-white text on Navy, Coal.
- Blue Tint 3 text on Navy or Coal (professional mode body text).

**Never:**
- Yellow as text, in any circumstance.
- Navy text on Navy or Coal.
- Light text (Blue, Blue tints, Yellow tints) on light backgrounds.
- Any blue-on-blue combinations.

## Scalability modes

Every Jiffi surface is either playful or professional. Pick one per surface and keep it consistent inside.

**Playful** — Blue (#599CFF) background + Navy (#0F063C) text + brighter character illustrations. Use for casual, social, marketing contexts.

**Professional** — Navy (#0F063C) background + Blue Tint 3 (#D5E6FF) text + limited-colour illustrations. Use for formal, enterprise, proposal contexts.

Flip these at runtime in CSS with `[data-jiffi-mode="playful"]` or `[data-jiffi-mode="professional"]` (see `../tokens/tokens.css`).

## Typography

### Simula (primary heading face)

- Use for: main headings, pull quotes, large display text.
- Weight: Book (regular) only. No bold headings.
- Letter spacing: -1%.
- Line spacing: slightly larger than font size for readability.
- Google fallback: Ovo.
- System fallback: Georgia.
- Character: elegant serif with personality, high contrast strokes, slightly quirky letterforms.

### Satoshi (secondary body face)

- Use for: body copy (Regular weight), subheadings (Bold weight).
- Letter spacing: -1%.
- Line spacing: 3:4 ratio to font size (16px text, ~21px line height).
- Google fallback: Plus Jakarta Sans.
- System fallback: Arial.
- Character: clean, modern geometric sans-serif, friendly but professional.

### Hierarchy

| Level | Font | Weight | Purpose |
| --- | --- | --- | --- |
| H1 / Display | Simula | Regular | Page titles, slide titles, hero text |
| H2 / Subheading | Satoshi | Bold | Section headings, card titles |
| Body | Satoshi | Regular | Paragraphs, descriptions |
| Pull quote | Simula | Regular | Featured quotes, callouts |
| Caption / Small | Satoshi | Regular | Labels, footnotes, metadata |

### Typography rules

- Simula for main headings (it carries the brand personality).
- Satoshi for everything else.
- Differentiate levels through size, weight, and placement, not font mixing within the same level.
- Main heading dominant, subheading supportive, body legible.
- Text can be left or centre-aligned, positioned top/middle/bottom.
- Don't make headings and subheadings too similar in size.
- Don't rely on colour alone to create hierarchy.
- Don't distort or over-stylise type.

## Shape and corners

The Jiffi wordmark has soft, curved edges. All shapes echo that character.

- Gentle rounded corners on rectangles and cards. Not sharp, not pill-shaped.
- Pills are reserved for primary CTA buttons.
- The "just right" corner radius is roughly 8-12% of the shorter dimension.
- Scale radius with object size: larger shapes get slightly larger radii.

## Shadow

Subtle. Shadows lift elements gently, they never create dramatic depth.

- Card: `0 2px 6px rgba(0, 0, 0, 0.10)`.
- Elevated (modals, hero surfaces): `0 8px 24px rgba(15, 6, 60, 0.12)`, tinted with navy for warmth.

## Logo usage

The brandmark is the primary visual representation. Always use supplied logo files, never recreate.

- Clear space = the height of the 'i' body on all four sides.
- Preferred minimum: 10mm / 28px high. Absolute minimum: 6mm / 17px high.
- Never: change spacing, stretch, distort, change font, angle, add effects (drop shadow), rearrange elements, use over busy backgrounds, or change colours outside the brand palette.
- Co-branding: equal hierarchy with partner logos. No partner logo may exceed the Jiffi brandmark height. Logos spaced one J-height apart.

### Tagline lockup

- Large format: logo centred above, tagline "Tech specialists. Clarity makers." below.
- Small format: logo left, tagline right at the same height.

### The two tittles

The two 'i' tittles tell the brand story: the first is spiky (chaos), the second is smooth with a star (clarity). The logo transitions from chaos to clarity in its letterforms. Worth knowing when writing copy about the brand.

## Characters: Chaos and Clarity

Two illustrated mascots embody the narrative arc.

- **Chaos** — Spiky yellow character with a worried/uncertain expression. The messy state before Jiffi.
- **Clarity** — Smooth round yellow character with a peaceful/content expression and a star sparkle. The outcome after Jiffi's work.

Rules:
- Always yellow.
- Never recolour, show from behind, adjust proportions, change the navy outline, or combine with other illustration styles.
- They appear solo or together.

### Two illustration styles

- **Playful** — For casual, social, marketing contexts. Brighter, more animated.
- **Professional** — For formal, enterprise contexts. More restrained, limited colour.

## Layout patterns

### Web / HTML / React

- Background: white or off-white (#F4F4F4).
- Accent: Blue (#599CFF) for buttons, links, highlights.
- Text: Navy (#0F063C) on light backgrounds.
- Rounded corners on cards and containers.
- Generous whitespace, large Simula headlines, Chaos/Clarity characters as visual anchors.
- Primary CTA: pill-shaped, navy background, white text, optional Clarity character icon.
- Secondary links: underlined text with arrow icon.

### Hero sections

- Generous whitespace, large centred Simula headline, small body beneath, single CTA button.
- Optional "yellow blob" treatment: content sits inside a large organic yellow shape (Chaos silhouette) for emphasis.

### Service cards

- Light blue (Blue Tint 2 or Blue Tint 3) background, navy text, small character illustration at the bottom of the card.

### CTA sections

- Light blue background rounded rectangle, Chaos + Clarity characters, bold headline, body text, "Book a clarity call" button with Clarity character icon.

### Presentations (PPTX)

| Slide type | Background | Text | Accent |
| --- | --- | --- | --- |
| Title slide | Navy | White / Blue Tint 3 | Blue or Yellow |
| Section divider | Blue | Navy | Yellow |
| Content slide | Off-white or White | Navy | Blue |
| Data / chart | White | Navy | Blue palette |
| Closing slide | Navy | White | Blue |

Fallback fonts for PPTX generation: Simula -> Georgia, Satoshi -> Arial.

### Proposals / SOWs

**Playful variant:** Blue cover, navy Jiffi logo, Clarity character peeking from bottom, client name in large Simula, yellow speech bubble greeting (e.g. "Hey Messina!").

**Professional variant:** Navy cover, white/light Jiffi logo, subtitle "Bringing clarity to your tech." in Blue Tint 3.

Both variants share:
- Services page: blue header bars for service names, structured content below.
- Pricing page: clean table with yellow highlight row for totals.
- Footer: Jiffi logo + "Tech specialists. Clarity makers." + www.jiffi.co.
