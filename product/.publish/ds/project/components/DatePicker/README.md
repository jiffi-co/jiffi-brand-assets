# DatePicker

A date, typed in the market's format or chosen from a calendar.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The chosen date as yyyy-mm-dd, when the page holds it. |
| `defaultValue` | `string` |  | The date to start with, as yyyy-mm-dd, when the DatePicker holds it. |
| `onChange` | `(value: string) => void` |  | Called with the chosen date as yyyy-mm-dd, or an empty string when the field is cleared. |
| `min` | `string` |  | The earliest date that can be chosen, as yyyy-mm-dd. Earlier days are struck through and cannot be pressed. |
| `max` | `string` |  | The latest date that can be chosen, as yyyy-mm-dd. |
| `placeholder` | `string` |  | The shape a typed date takes. The locale's own by default: dd/mm/yyyy in en-AU. |
| `open` | `boolean` | `false` | Design mode: draws the calendar open in place, for a board. It takes no focus and blocks nothing. Never in a product. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed date that does not read. |
| `disabled` | `boolean` | `false` | Faded, and the calendar does not open. Say why in the Field's hint. |
| `required` | `boolean` | `false` | Must be filled before the form saves. Inside a Field, the Field's required sets it. |
| `name` | `string` |  | The form field's name: a hidden input carries the date as yyyy-mm-dd, for a native form post. |
| `id` | `string` |  | The input's id. Inside a Field, the Field gives one. |
| `ariaLabel` | `string` |  | The name of a DatePicker outside a Field (aria-label in a product). |

## Behaviour

- Typing a date always works, in the market's order (day first in en-AU): 21/10/2026, 21.10.26, 21 10, 21102026 from a number pad, 21 Oct 2026 or 2026-10-21. A missing year is this year; a two-digit year more than 20 years ahead is last century (85 is 1985); four digits first is a year first (2026/10/21). It is checked when the person leaves the field or presses Enter, never while they type.
- A date that does not read, or falls outside min and max, stays as typed and says what to enter, through the Field around it and the browser's own validity.
- The calendar button at the end of the field opens the calendar in a portal, and so does Down in the field. It opens on the chosen day, or today, with focus on that day.
- The calendar is a grid. Left and Right move a day, Up and Down a week, Page Up and Page Down a month (with Shift, a year), Home and End to the start and end of the week. The month is announced as it changes.
- Enter or Space chooses the day; the field shows it and focus is back in the field. Escape closes the calendar without choosing, with focus back in the field; a second Escape is left to the page.
- It closes at once, with no fade. Tab from the end of the calendar goes on to what follows the field, Shift Tab from its start goes back to the calendar button, and either closes it.
- The week starts on the locale's first day: Monday in en-AU. Weekday names and month names come from the locale, and each day is read in full: Today, Wednesday 28 October 2026.

## States

- Empty with the date's shape as a placeholder, filled, open, a typed date that does not read, invalid and disabled.
- In the calendar: the chosen day in the primary fill, today with a dot under the number, days outside min and max struck through, and days from the next or last month in the subtle text.

## Copy

- Errors say what to enter: Enter a date as dd/mm/yyyy. Choose a date from 02/11/2026 to 27/11/2026.
- The calendar button is named so it reads with any label, as the label is written: Open calendar, Due date (never Choose starts). The calendar is Calendar, Due date.
- A chosen date shows its day of the week beside it (Thu), and a screen reader hears it after the date (Thursday): a date in numbers alone leaves people counting.

## Rules

- A date people know by heart (a birthday) is quicker typed: say the shape in the hint.
- Days are 36px, 44px on touch. The value is always yyyy-mm-dd; only what people read and type follows the locale.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Due date" hint="The invoice is due on this day.">
<x-import component-from-global-scope="Jiffi.DatePicker" ></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Start date">
<x-import component-from-global-scope="Jiffi.DatePicker" default-value="2026-11-02" name="start"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Delivery date" hint="Any day in November from the 2nd to the 27th.">
<x-import component-from-global-scope="Jiffi.DatePicker" min="2026-11-02" max="2026-11-27"></x-import>
</x-import>
</div>
```

## Scripted checks

- A chosen date shows its day of the week and is read with it; the button reads with any label
- The day of the week holds 4.5:1 on the field, in both themes, and a disabled field shows none
- The calendar opens on the chosen day; arrows move by day and week, Page Up and Page Down by month, Home and End to the week's ends
- Enter chooses the day, the calendar closes at once, and focus is back in the field
- Tab from the end of the calendar goes on to the next field, Shift Tab from its start goes back to its button, and either closes it
- Escape closes the calendar without choosing, focus is back in the field, and a second Escape reaches the page
- A typed date reads in the locale's order, and one that does not read is caught when the person leaves the field
- Days outside min and max cannot be chosen, and a typed date outside them says the range
- The week starts on Monday in en-AU, with the locale's weekday names
- The chosen day keeps the focus outline 2px clear of its fill, in both themes
- Touch: 44px days and a 40px calendar button
- Forced colours keep the chosen day and the focused day visible
- Drawn open for a design, it is a still picture: no focus guards, no tab stops in the calendar
