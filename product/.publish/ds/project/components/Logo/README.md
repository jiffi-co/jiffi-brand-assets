# Logo

The brand's mark, from the master artwork: never set in type, never redrawn.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `mark` | `"full" \| "symbol"` | `"full"` | The full logo, or the symbol alone for square and narrow places such as the collapsed rail. A brand without a symbol shows its full logo. A mark much wider than tall (over 1.5 times) is never taken as the symbol: the starter leaves it out, and the icons rail shows its Home control. |
| `color` | `"auto" \| "on-light" \| "on-dark" \| "ink" \| "rail"` | `"auto"` | Which of the brand's approved renditions. See Renditions. |
| `height` | `number` |  | Height in px. Defaults to the logo system's preferred size, and the symbol to its own, 24px, never the full logo's. Anything under its minimum (the symbol's, for the symbol) is raised to it. |
| `clearspace` | `boolean` | `false` | Adds the logo system's clear space around the mark as padding. Off where layout already keeps it clear. |
| `title` | `string` | `the brand's name` | Its accessible name. Pass "" when a parent link already names it. |

## Renditions

| color | What it draws |
| --- | --- |
| auto | The light-ground rendition, the dark-ground one in the dark theme (or the single ink when the brand has none), and the single ink in forced colours |
| on-light | The rendition approved on light grounds, whatever the theme |
| on-dark | The rendition approved on dark grounds, or the single ink |
| ink | One ink in currentColor: the parent sets it, such as the label colour on a brand-coloured rail |
| rail | The rendition made for the rail's ground, from the rail's tone in each theme: the dark-ground one on a rail darker than its words. A direction's class that recolours the rail moves it too |

## Behaviour

- An image named by its title, the brand's name by default. With title="" it is hidden, for a link that already names it.
- The theme picks the rendition in CSS, so the server, the canvas and the product agree. Forced colours show the single ink as CanvasText, because an SVG keeps its own colours there.
- A brand whose logo is one coloured file gets its single ink from the starter, made from that file with every ink turned to the text colour, and named as derived in lib/brand.ts. That ink is what a dark ground shows until the brand supplies its own reversed file. A logo that cannot be recoloured (a picture, a gradient, near-white parts that show only on its other inks) gets none, and the checks say which file the brand has to supply.
- On the rail the rail's tone picks it, through --rail-mark-on-light and --rail-mark-on-dark, which the tokens set in each theme and a direction's class flips with the rail. Chosen when the bundle was built, a green-rail direction drew the mark made for dark grounds on green.

## Layout

- The height is set and the width follows the artwork, so it is never stretched. Clear space is padding worked out from the height and the logo system's ratio.
- The symbol has a size of its own, 24px or its minimum if that is larger, so it fits the icons rail's 40px home control. The full logo's preferred height, raised to a wide logo's minimum, once drew a symbol 107px wide there.

## Rules

- In product it lives in the rail lockup and on sign-in, never repeated in page headers.
- Tight-viewBox copies only: with the clear space inside the viewBox, the reference's letters were 9px tall in a 20px logo.
- Never stretch, rotate, add effects or recolour it outside its renditions. Variants, clear space and minimums come from the brand's logo system (brand-system's 08-logo-system.md).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="flex flex-wrap items-stretch gap-4">
<div class="flex flex-col items-start gap-3 rounded-md border border-line bg-surface p-5"><x-import component-from-global-scope="Jiffi.Logo"></x-import><span class="type-meta text-text-muted">auto, follows the theme</span></div>
<div data-theme="light" class="flex flex-col items-start gap-3 rounded-md border border-line bg-surface p-5"><x-import component-from-global-scope="Jiffi.Logo" color="on-light"></x-import><span class="type-meta text-text-muted">on-light</span></div>
<div data-theme="dark" class="dark flex flex-col items-start gap-3 rounded-md border border-line bg-surface p-5"><x-import component-from-global-scope="Jiffi.Logo" color="on-dark"></x-import><span class="type-meta text-text-muted">on-dark</span></div>
<div class="flex flex-col items-start gap-3 rounded-md bg-brand p-5 text-on-brand"><x-import component-from-global-scope="Jiffi.Logo" color="ink"></x-import><span class="type-meta">ink, on the brand colour</span></div>
</div>
```

## Scripted checks

- It is an image named for the brand, drawn from the artwork and never set in type
- Inside a link that names it, it is hidden, so nothing is read twice
- A height under the logo system's minimum is raised to it
- The symbol is drawn at its own size, held to the symbol's minimum, never the full logo's height
- The theme picks the rendition, in both themes
- On the rail it draws the rendition made for the rail's ground, and a direction's class flips it with the rail, in both themes
- In forced colours the single ink stands in, drawn in CanvasText
- The ink rendition takes the colour of the text around it
