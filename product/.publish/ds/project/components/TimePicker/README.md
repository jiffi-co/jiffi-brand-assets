# TimePicker

A time, typed or chosen from a list, in the market's locale.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The chosen time as HH:mm on the 24-hour clock, when the page holds it. |
| `defaultValue` | `string` |  | The time to start with, as HH:mm, when the TimePicker holds it. |
| `onChange` | `(value: string) => void` |  | Called with the chosen time as HH:mm, or an empty string when the field is cleared. |
| `step` | `number` | `15` | Minutes between the times in the list. Any time can still be typed. |
| `min` | `string` |  | The earliest time in the list and the earliest accepted, as HH:mm. |
| `max` | `string` |  | The latest time in the list and the latest accepted, as HH:mm. |
| `from` | `string` |  | A start time, as HH:mm. The list begins after it, each time shows how long from it in hours (8.5 h), and a time typed without am or pm reads as the one after it. |
| `placeholder` | `string` |  | An example of a time to type, such as 9:30 am. Never an instruction. |
| `open` | `boolean` | `false` | Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed time that does not read. |
| `disabled` | `boolean` | `false` | Faded and closed. Say why in the Field's hint. |
| `required` | `boolean` | `false` | Must be filled before the form saves. Inside a Field, the Field's required sets it. |
| `name` | `string` |  | The form field's name: a hidden input carries the time as HH:mm, for a native form post. |
| `id` | `string` |  | The input's id. Inside a Field, the Field gives one. |
| `ariaLabel` | `string` |  | The name of a TimePicker outside a Field (aria-label in a product). |

## Behaviour

- A combobox whose list suggests and never filters: focus stays on the input, and the input points at the time in hand.
- Typing moves the list to the time it starts, or the one it reads as (930, 9.30, 21:30, 9pm), with that time in hand. Of the times that start the same way, the one nearest the chosen time is in hand, so 12 is noon and not midnight.
- Enter takes the time typed, even one between the list's steps (9:50 pm); after Up or Down, Enter takes the time in hand. Escape closes the list and keeps what was typed; a second Escape is left to the page.
- Down or Up opens the list at the chosen time, or the nearest. Alt and Up closes it. The clock at the end of the field, or a press on the field, opens it; a press on the Field's label only focuses it. The clock is named after its field (Show times for Start), so pickers on one page never share a name.
- Times read in the market's locale: 9:30 pm in en-AU, 21:30 where the 24-hour clock is the norm. The value is always HH:mm.
- With a start time (from), the list begins after it, and each time says how long that is in hours, through the formatter's hours style, so what people type and what they read agree. A finish typed without am or pm reads as the one after the start: 5 after a start of 9 is 5 pm.
- A time that does not read, or falls outside min and max, is caught when the person leaves the field, never while they type, and says what to enter through the Field.

## States

- Empty with an example as a placeholder, filled, open with the time in hand and the chosen time ticked, a typed time that does not read, invalid and disabled.

## Copy

- Errors say what to enter: Enter a time like 9:30 am. Choose a time after 9:00 am.

## Rules

- A duration on its own (7.5 hours on a timesheet) is a NumberInput with an h suffix, not a TimePicker.
- Times are 36px rows, 44px on touch. Keep the step to what the product records: 15 minutes for shifts, 30 for bookings.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Start">
<x-import component-from-global-scope="Jiffi.TimePicker" default-value="09:00" name="start"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Finish" hint="Hours are counted from the start.">
<x-import component-from-global-scope="Jiffi.TimePicker" from="09:00" default-value="17:00" name="finish"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Reminder">
<x-import component-from-global-scope="Jiffi.TimePicker" placeholder="9:30 am" name="reminder"></x-import>
</x-import>
</div>
```

## Scripted checks

- Typing moves the list to the time it reads as, and Enter takes what was typed, written in the locale's way
- Down opens the list at the chosen time, Down moves, and Enter takes the time in hand
- Touch: the clock is the control's full height, 40, 44 and 48px at sm, md and lg, and the box keeps its edge
- Each clock is named after its field, so two pickers on a page never share a name
- A finish counts the hours from the start, in the hours style, and reads 5 as 5 pm
- A time that does not read, or is before the start, is caught when the person leaves the field
- Escape closes the list and keeps what was typed, focus on the input; a second Escape reaches the page
- The chosen time scrolls into view when the list opens
- Touch: 44px options, a 40px clock and 16px text
- Forced colours keep the time in hand outlined, in both themes' structure
- Drawn open for a design, it is a still picture with the chosen time in view and its hours shown
