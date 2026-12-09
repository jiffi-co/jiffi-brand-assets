# Root

The theme and the shortcut setting for everything inside, around every board and preview.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `theme` | `"light" \| "dark"` |  | Light or dark for the whole board. Leave it out where the host page sets the theme, as a Design System preview does. |
| `background` | `"canvas" \| "surface" \| "none"` | `"canvas"` | The page colour behind the board, set with the theme. |
| `shortcuts` | `boolean` | `true` | False turns single-key shortcuts off inside, for speech-input and switch users. |
| `touch` | `boolean` | `false` | Draws everything inside at the touch sizes, a portal's dialog or menu included. Set it on every board under 640px: the canvas is viewed with a mouse. |
| `reading` | `boolean` | `false` | A surface people read rather than work in (a participant portal, an email): nothing inside under 16/24, every component's meta, label and caption included. A product sets data-reading on its own layout for the same floor. |

## Behaviour

- Sets the theme on the page as well as on itself, because a menu, dialog or toast opens in a portal outside the board and has to match the board it opened from.
- Carries the tooltip provider, so a tooltip works anywhere inside.
- Adds no padding and no box of its own.

## Rules

- A screen is one theme. A nested Root may flip one region, such as a dark preview inside a light page, and nothing more.
- Products offer the shortcut setting in their own settings, for speech-input and switch users.

## Review

- Single-key shortcuts had no off switch (round 3).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Button">With a mouse</x-import>
<x-import component-from-global-scope="Jiffi.Root" touch="{{yes}}" background="none"><x-import component-from-global-scope="Jiffi.Button">As on a phone</x-import></x-import>
```

## Scripted checks

- touch draws what is inside at the touch sizes, with a mouse
- reading sets no text inside under 16/24, components' meta included, and leaves the working screen around it alone
- Root sets the board's theme and shortcut setting on the page, so a portal matches the board
- A nested Root flips its own region and leaves the page alone
