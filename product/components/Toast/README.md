# Toast

A brief confirmation after an action, on the inverse surface, with Undo when the action can be reversed.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "success" \| "warning" \| "danger"` | `"neutral"` | Shown by the icon: CircleCheck, TriangleAlert or CircleAlert. Neutral has none. The surface stays the same. |
| `children` | `ReactNode` |  | One sentence, past tense, with a full stop: "[3] invoices sent." |
| `icon` | `IconName` |  | Replaces the tone's icon. |
| `action` | `string` |  | The action's label when the action can be reversed: "Undo". |
| `onAction` | `() => void` |  | Runs the action. |
| `onClose` | `() => void` |  | Shows a close button. Without it there is none. |
| `closeLabel` | `string` | `"Dismiss"` | The close button's label. Its accessible name, like Undo's, ends with the toast's sentence: Dismiss [3] invoices sent. |
| `floating` | `boolean` | `false` | Fixed at the bottom centre of the window, never wider than the screen, as a polite status. ToastRegion places its own toasts. |

## Behaviour

- Shown through ToastRegion, which times it, pauses it and announces it. A floating toast on its own is a polite status.
- Undo and close are real buttons. Their focus outline is drawn in the toast's own text colour, because the system's focus colour vanishes on the inverse surface.

## Layout

- As wide as its sentence, up to 576px, then it wraps. Never wider than the screen.
- Undo and close are 32px, 44px on touch, and the sentence and icon line up with them.
- Floating, it sits 24px above the bottom of the window, and 88px below 640px so it clears the phone action bar.

## States

- Four tones, with or without Undo, with or without a close button, in place or floating.

## Copy

- One sentence, past tense, with a full stop: "[3] invoices sent." Never "Success!" or "Done!".
- The action is one word, verb first: Undo, View.

## Rules

- Errors that need action are Alerts, never toasts.
- It goes after 5 seconds, or 8 with Undo, and pauses while hovered or focused or while the page is hidden. ToastRegion does the timing.
- Only text-inverse is measured against surface-inverse, so a tone shows by its icon in the toast's text colour, never by a colour of its own.
- If an action can be undone, do it and offer Undo instead of asking first in a Dialog.

## Review

- Undo was 46 by 24px on touch (round 3).

## Open

- The reference bundle's Toast was static and the production toast library timed it. ToastRegion, to build, now times both.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Toast">Draft saved.</x-import>
<x-import component-from-global-scope="Jiffi.Toast" tone="success" action="Undo">[3] invoices sent.</x-import>
<x-import component-from-global-scope="Jiffi.Toast" tone="warning">Price list saved with [2] items still unpriced.</x-import>
<x-import component-from-global-scope="Jiffi.Toast" tone="danger">[Invoice 1042] deleted.</x-import>
```

## Scripted checks

- Long sentences and unbroken addresses wrap inside the toast on a phone
- Undo is at least 44px square on touch
- Undo and close are at least 24px on a desktop, with 8px between them
- Focus shows in the toast's own text colour, in both themes
- The sentence holds 4.5:1 on the inverse surface, in both themes
- A tone shows by its own icon, drawn in the toast's text colour
- Forced colours keep the toast's edge, and its buttons draw no outline at rest
- A floating toast is a polite status at the bottom centre of the window
- Below 640px a floating toast clears the phone action bar and fits the screen
