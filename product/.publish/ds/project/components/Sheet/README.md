# Sheet

A panel from the right, in the shell's form like the rail, for a record or a longer edit without leaving the list.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Shows it. The page owns the state and closes it in onClose. |
| `inline` | `boolean` | `false` | Draws it in place, with no scrim, portal or focus trap, for a design on a canvas. |
| `title` | `ReactNode` |  | The record's name, or what the edit is. |
| `description` | `ReactNode` |  | One line under the title. |
| `footer` | `ReactNode` |  | The buttons, secondary then primary, under a hairline at the foot. On a canvas, built in the board's script. |
| `onClose` | `() => void` |  | Escape, the close button and a click on the scrim call it. |
| `width` | `number` | `440` | Its widest, in pixels. Never wider than the screen less the shell's inset each side. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title's heading level, so no page or board skips one. |
| `returnFocus` | `RefObject<HTMLElement>` |  | Where focus goes on close when nothing had focus as it opened. |
| `children` | `ReactNode` |  | The body. It scrolls between the header and the footer. |

## Behaviour

- As Dialog: focus moves in and stays, Escape and the scrim close it, and focus returns to the row that opened it.
- Focus lands on the title, so a screen reader hears the record's name first and no action is in hand as it opens (a record's footer may start with a destructive one). Tab moves on from there.
- Escape closes only the top layer: a confirmation the sheet opened closes first, then the sheet.
- It slides in and closes at once: an exit animation would keep it live, and swallow an Escape meant for the layer beneath. Focus is back on the row the moment it closes. Drawn inline for a design, it has no live layer at all.
- It opens in a portal and copies the theme of the place it opened from.

## Layout

- In the shell's form, as the rail is: against the top, right and bottom of the screen and square when the rail meets the window edge, or 8px in with the rail's corners when it floats. Never wider than the screen less that inset, so on a phone it fills the width.
- The header and the footer stay put while the body scrolls, so the actions never leave the screen.

## Rules

- On wide screens a record's detail sits beside the list instead. Under 1280px it becomes this sheet.
- A sheet may open a confirmation dialog. It never opens another sheet.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="position: relative; box-sizing: border-box; width: 760px; height: 520px; overflow: hidden; background: var(--canvas); border: 1px solid var(--line);"><x-import component-from-global-scope="Jiffi.Sheet" style="position: absolute; top: var(--shell-inset, 0px); right: var(--shell-inset, 0px); bottom: var(--shell-inset, 0px); width: 440px;" inline="{{yes}}" heading-level="{{h3}}" title="[Invoice 1039]" description="Sent to [Northside Dental] on [3 October]" footer="{{ui.recordFooter}}">
<dl style="margin: 0; display: grid; grid-template-columns: max-content 1fr; gap: 12px 24px;">
<dt style="color: var(--text-muted);">Client</dt><dd style="margin: 0; color: var(--text-strong);">[Northside Dental]</dd>
<dt style="color: var(--text-muted);">Amount</dt><dd style="margin: 0; color: var(--text-strong); font-variant-numeric: tabular-nums;">[$2,490.50]</dd>
<dt style="color: var(--text-muted);">Status</dt><dd style="margin: 0; color: var(--text-strong);">Overdue by 4 days</dd>
<dt style="color: var(--text-muted);">Issued</dt><dd style="margin: 0; color: var(--text-strong);">[3 October]</dd>
<dt style="color: var(--text-muted);">Due</dt><dd style="margin: 0; color: var(--text-strong);">[17 October]</dd>
<dt style="color: var(--text-muted);">Reference</dt><dd style="margin: 0; color: var(--text-strong);">[INV-1042-MARCH]</dd>
</dl>
</x-import></div>
```

## Scripted checks

- Focus moves into the sheet, and Tab wraps inside it
- Escape closes it and focus returns to the row that opened it
- Escape closes a confirmation the sheet opened first, then the sheet: nothing swallows the second Escape
- When the confirmation closes the sheet too, focus goes back to the row, never the page body
- A sheet drawn inline for a design takes no Escape and adds no tab stop
- A click on the scrim closes it
- It sits at the shell's inset from the screen's edges with the rail's corners, and the actions stay on screen while the body scrolls
- On a phone it fills the width inside the same inset
- The open sheet takes the theme of the page it opened from
- headingLevel sets the title's level, and the sheet is named by it
