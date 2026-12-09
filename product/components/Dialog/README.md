# Dialog

A focused decision or a short form over the page.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Shows it. The page owns the state and closes it in onClose. |
| `inline` | `boolean` | `false` | Draws it in place, with no scrim, portal or focus trap, for a design on a canvas. |
| `title` | `ReactNode` |  | For a confirmation, a question with the thing and the count: Delete 3 draft invoices? |
| `description` | `ReactNode` |  | One or two sentences under the title: what happens, and to what. |
| `footer` | `ReactNode` |  | The buttons, secondary then primary. On a canvas, built in the board's script. |
| `footnote` | `ReactNode` |  | One line beside the buttons, such as what is recorded. |
| `onClose` | `() => void` |  | Escape, the close button and a click on the scrim call it. |
| `width` | `400 \| 520 \| 720` | `520` | Its widest. Full width under 640px, where it rises from the bottom. |
| `scrimClose` | `boolean` | `true` | false once a form inside has changes, so a stray click cannot lose them. Escape still closes it. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title's heading level, so no page or board skips one. |
| `returnFocus` | `RefObject<HTMLElement>` |  | Where focus goes on close when nothing had focus as it opened, such as a dialog a shortcut opened. |
| `children` | `ReactNode` |  | The body: up to five fields, or the before and after of a change. |

## Behaviour

- Focus moves to the first control inside and stays there: Tab and Shift Tab wrap within the dialog.
- Escape, the close button and a click on the scrim cancel it. Focus goes back to what opened it, or to returnFocus when nothing had focus, unless something else has taken focus by then.
- Escape closes only the top layer: a menu inside the dialog closes first, then the dialog.
- It fades in and closes at once: an exit animation would keep it live, and swallow an Escape meant for the layer beneath. Focus is back on the opener the moment it closes, and a dialog opened from a menu's action hands focus to the menu's trigger.
- It opens in a portal above everything, and copies the theme of the place it opened from where that differs from the page's. Drawn inline for a design, it has no live layer at all.

## Layout

- Centred over the scrim on a wide screen. Under 640px of screen it rises from the bottom, full width, with its buttons stacked full width in reading order and clear of the phone's safe area.
- Drawn in place, it measures its container instead, so a phone-width board shows the phone form.

## Copy

- The primary repeats the verb with the count: Delete 3 invoices. Never OK or Yes.
- The secondary says what staying means: Cancel, or Keep editing.

## Rules

- It is the heaviest feedback there is, so it comes last: if the action can be undone, do it and offer Undo instead.
- A destructive confirm uses danger-solid. A change to a customer's account shows the before and after, and says what is recorded.
- Up to five fields fit a dialog; longer edits take a Sheet or a page. Never a dialog on a dialog.

## Review

- It neither trapped nor returned focus (round 1).
- The starter's backdrop blur came out (round 4).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Dialog" inline="{{yes}}" heading-level="{{h3}}" width="{{w400}}" title="Delete 3 draft invoices?" description="[Invoice 1042], [Invoice 1043] and [Invoice 1044] go for good. None of them has been sent." footer="{{ui.deleteFooter}}"></x-import>
```

## Scripted checks

- Focus moves into the dialog, and Tab and Shift Tab wrap inside it
- Escape closes a menu inside the dialog first, then the dialog: nothing swallows the second Escape
- Focus returns to the button that opened it
- Focus goes to the return target when nothing had focus as it opened
- A click on the scrim closes it, unless a form inside has changes
- On a phone it rises from the bottom, full width, buttons stacked in reading order clear of the safe area
- The scrim has no backdrop blur (round 4)
- The open dialog takes the theme of the page it opened from
- Escape closes it at once, and focus is on the opener the moment it closes
- A dialog drawn inline for a design takes no Escape and adds no tab stop
- Switching the page's theme while it is open switches the dialog too
- The close button is 32px, 40px on a touch screen
- On a touch screen the close button and the footer buttons are 40px at least
- headingLevel sets the title's level
