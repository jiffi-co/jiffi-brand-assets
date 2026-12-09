# CommandMenu

The palette: jump to any record, run an action or ask the assistant, from anywhere, on Cmd or Ctrl K.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `groups` | `Array<{ label: string; items: CommandAction[] }>` |  | Each item is { label, icon, description, keywords, shortcut, meta, onSelect }. Groups in this order: Jump to, Actions. |
| `placeholder` | `string` | `"Search or ask"` | "Search" when there is no onAsk, so the field promises nothing it cannot do. |
| `query` | `string` |  | The words each opening starts with, for a design on a canvas. Without it, every opening starts empty. |
| `onSelect` | `(item: CommandAction) => void` |  | Called with the result that ran, after its own onSelect. The shell navigates here and closes the phone drawer. |
| `onClose` | `() => void` |  | Escape, the scrim and running a result call it. |
| `emptyText` | `string` |  | The line shown when nothing matches and there is no onAsk. |
| `onAsk` | `(query: string) => void` |  | Wires the assistant: an Ask result comes last, and Enter asks when nothing else matches. |
| `modal` | `boolean` | `false` | Opens it near the top of the page as a dialog that holds focus. Without it, it sits in place. |
| `open` | `boolean` | `false` | Shows the modal palette. The shell owns the state, and binds Cmd or Ctrl K. For a design on a canvas, leave modal off and the palette draws in place. |
| `label` | `string` | `"Search"` | Names the search field and the dialog. |
| `returnFocus` | `RefObject<HTMLElement>` |  | Where focus goes on close when nothing had focus as it opened, as when a shortcut opened it. |

## Behaviour

- Typing filters every group with a plain "contains" on labels and keywords, so results keep the order people learnt.
- The first result is in hand from the first keystroke, and the field's aria-activedescendant follows it, so screen readers follow the result in hand. Up, Down, Home and End move it, and it scrolls into view. Enter runs it.
- A polite live region gives the count after each keystroke, and says nothing for the state an opening starts in.
- Every opening starts empty. Running a result closes the palette. Escape closes it at once, and focus is back on whatever had it the moment it closes, or on returnFocus when a shortcut opened it.
- For a design on a canvas, leave modal off: the palette then draws in place, with no live layer to take the board's Escape key or add a tab stop.

## Layout

- It opens near the top on every screen, because a phone keyboard takes the bottom half. On a touch screen the key hints hide and a close button shows.

## States

- The result in hand takes the hover tint and a control edge. With no matches and no onAsk, one line says so and promises nothing.

## Copy

- The Ask result says what it will ask: Ask about “pay run”.

## Rules

- Groups in this order: Jump to, Actions, then Ask, which the palette adds last when onAsk is passed.
- Offer to ask the assistant only when onAsk is passed. Records are found by name, and by any keywords given.

## Review

- It did not filter (round 1).
- The active result did not scroll into view (round 2).
- The starter's palette could not find records (round 5).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.CommandMenu" groups="{{groups}}" on-select="{{run}}" on-ask="{{ask}}"></x-import>
```

## Scripted checks

- The first result is chosen from the first keystroke, and aria-activedescendant follows it
- Enter runs the result in hand, closes the palette and returns focus to the opener
- Matching is a plain contains on labels and keywords, in the order given (round 1)
- Records are found by name and by their keywords (round 5)
- A polite live region gives the count after each keystroke
- Escape closes it at once, and focus is on the opener the moment it closes
- Palettes drawn in place for a design take no Escape and add no tab stop
- Every opening starts empty
- Up, Down, Home and End move the result in hand, and it scrolls into view (round 2)
- With no matches, Enter asks the assistant, and without onAsk the empty line promises nothing
- Opened by a shortcut, focus goes to the return target when it closes
- A command that opens a dialog hands focus back to Search when that dialog closes
- On a phone it opens near the top, the key hints hide and a close button shows
- Results are 36px tall, with the hints shown, on a desktop
- In forced colours the result in hand stays outlined
- The open palette takes the theme of the page it opened from
