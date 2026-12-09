# Character

The brand's character, marking a state: welcome, working, done, all caught up, nothing found, help.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `pose` | `"welcome" \| "working" \| "done" \| "caught-up" \| "needs-person" \| "nothing-found" \| "could-not-load" \| "help"` |  | The moment it marks. A moment the brand's pack has no pose for renders nothing, and the words carry it. |
| `size` | `number` | `96` | Height in px. The width follows the drawing, so it is never squashed. |
| `flat` | `boolean` | `false` | The 2D rendition, when the pack also has 3D stills. |
| `motion` | `boolean` | `false` | A gentle bob, for working and calm moments only: three swings, under five seconds, then still. It never runs under reduced motion. |

## Behaviour

- Decorative, so hidden from screen readers: the words beside it carry the meaning.
- A pose drawn in one dark ink (a brand's black line drawing) is drawn in currentColor by the starter, so it takes the text colour around it and reads on a dark ground as on a light one. A brand's black line drawings vanished on dark grounds before.
- A pose in a colour, or in more than one, keeps its own colours, so on a dark ground it can lose contrast or glare: the pack has no dark rendition. Keep such a pose off dark grounds, or ask the brand for one drawn for them. A still (PNG, JPEG, WebP) is a picture and keeps its colours too.
- Its loop never runs under reduced motion, and stops or starts when the setting changes while it is on screen.
- Renders nothing when the brand has no character, or no pose for the moment.
- A brand with no character draws none, and its card says so in place of the poses: the words carry every moment.

## Rules

- One per screen, and only in empty, loading, done, error, welcome and help moments. Never in tables, forms or a busy dashboard.
- Never recoloured, flipped, rotated, cropped or squashed, and never two renditions on one screen.
- A character for mess or trouble stands for the system's mess, never the person's own mistake, so it never appears on a form error.
- Never invent a pose the pack does not have. A moment with no pose gets no picture.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<sc-if value="{{hasCharacter}}"><div class="flex flex-wrap items-end gap-10">
<div class="flex flex-col items-center gap-2"><x-import component-from-global-scope="Jiffi.Character" pose="welcome"></x-import><span class="type-meta text-text-muted">welcome</span></div>
<div class="flex flex-col items-center gap-2"><x-import component-from-global-scope="Jiffi.Character" pose="working"></x-import><span class="type-meta text-text-muted">working</span></div>
<div class="flex flex-col items-center gap-2"><x-import component-from-global-scope="Jiffi.Character" pose="done"></x-import><span class="type-meta text-text-muted">done</span></div>
<div class="flex flex-col items-center gap-2"><x-import component-from-global-scope="Jiffi.Character" pose="nothing-found"></x-import><span class="type-meta text-text-muted">nothing-found</span></div>
<div class="flex flex-col items-center gap-2"><x-import component-from-global-scope="Jiffi.Character" pose="help"></x-import><span class="type-meta text-text-muted">help, in one ink</span></div>
</div></sc-if>
<sc-if value="{{noCharacter}}"><p class="type-body max-w-measure text-text-muted">{{brandName}} has no character, so Character draws nothing, here or in the product. The words beside it carry each moment, as the examples below show.</p></sc-if>
```

## Scripted checks

- It is decoration, hidden from screen readers
- A brand with no character says so on its card, in place of the poses
- A moment the pack has no pose for renders nothing
- Its loop runs when asked for
- Its loop stops by itself inside five seconds
- Its loop never runs under reduced motion
- A pose drawn in one ink takes the colour of the text around it, in both themes
- It keeps the drawing's proportions at every size
