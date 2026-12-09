# Toggletip

A definition behind an info button, opened by a press, a tap or Enter, and read out when it opens.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | The info button's name, saying what it explains: "About [net revenue]". |
| `content` | `ReactNode` |  | The definition: a sentence or two, never anything to press. A Popover holds controls. |
| `placement` | `"top" \| "bottom" \| "right" \| "left"` | `"top"` | Where it opens. It flips to stay on screen. |
| `open` | `boolean` |  | Design mode: shows it open, in place, for a board. |
| `icon` | `IconName` | `"Info"` | The button's icon. |

## Behaviour

- Hover shows it after 150ms, and moving away hides it, unless it was pressed open.
- A press, a tap, Enter or Space opens it and reads it out through a polite status beside the button. Focus stays on the button, which says it is expanded. Pressing again closes it.
- Escape or a press elsewhere closes it. Tab away closes it too.
- It opens in a portal, flipping to stay on screen. Shown open for a design, it is a still picture that takes no key, press or tab stop from the board.

## Layout

- The button is 24px, and its hit area grows to 40px on a touch screen without moving the words beside it.

## States

- Closed, open from hover, open from a press, and open in place for a design. It fades in and goes at once, so it never holds the next Escape on its way out. Reduced motion keeps the fade and drops the zoom.

## Copy

- The button names the term: "About net revenue", never "Info" or "Help". The definition says what is counted and what is left out.

## Rules

- For a definition people may need on a touch screen. A label for a control is a Tooltip.
- Nothing to press inside. A filter or an edit is a Popover.

## Review

- MetricCard's hint could not be opened on touch (round 4): a tap opens this one, and the button is 40px on touch.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: flex; align-items: center; gap: 4px; font: 500 14px/20px var(--font-sans); color: var(--text-muted);"><span>Net revenue</span><x-import component-from-global-scope="Jiffi.Toggletip" label="About net revenue" content="Paid invoices less refunds and credit notes, before GST."></x-import></div>
```

## Scripted checks

- Enter opens it and reads it out, and focus stays on the button
- Escape closes it, the status falls quiet, focus stays on the button, and the next Escape reaches the page
- A press opens it, a second press closes it, and a press elsewhere closes it
- Hover shows it after a short delay, and moving away hides it
- A tap opens it on a touch screen, where the button is 40px
- Forced colours give the definition an edge
- Open in place for a design, taking no focus, no key and no tab stop from the page
