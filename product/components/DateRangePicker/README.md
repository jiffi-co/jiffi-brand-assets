# DateRangePicker

A period for a report: two dates, typed or picked on a calendar, and said in words.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `{ from?: string; to?: string }` |  | The period's first and last days as yyyy-mm-dd, when the page holds it. |
| `defaultValue` | `{ from?: string; to?: string }` |  | The period to start with, when the DateRangePicker holds it. |
| `onChange` | `(value: { from?: string; to?: string }) => void` |  | Called with the period whenever either end changes. |
| `min` | `string` |  | The earliest day that can be chosen, as yyyy-mm-dd. |
| `max` | `string` |  | The latest day that can be chosen, as yyyy-mm-dd. |
| `presets` | `Array<{ label: string; from: string; to: string }>` |  | Named periods, chosen in one press beside the calendar: This month, Last financial year. |
| `compare` | `"previous" \| "year"` |  | Says what the period is compared with: the period just before it (a whole month compares with the month before), or the same dates last year. |
| `open` | `boolean` | `false` | Design mode: draws the calendar open in place, for a board. It takes no focus and blocks nothing. Never in a product. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed date that does not read. |
| `disabled` | `boolean` | `false` | Faded, and the calendar does not open. Say why in the Field's hint. |
| `required` | `boolean` | `false` | Both days must be filled before the form saves. |
| `name` | `string` |  | The form field's name: hidden inputs carry name[from] and name[to] as yyyy-mm-dd. |
| `id` | `string` |  | The first day's input id. Inside a Field, the Field gives one. |
| `ariaLabel` | `string` |  | The name of a DateRangePicker outside a Field (aria-label in a product). |

## Behaviour

- Two dates in one field, each typed in the market's format as a DatePicker's is, and checked when the person leaves either one. An end before the start is caught and said.
- The calendar button, or Down in either date, opens the calendar in a portal on the period's first day. Two picks make the period: the first starts it, the second ends it, and a second pick before the first swaps them. While the end is chosen, the days it would take are shown in the light tint as the person moves.
- The calendar keeps a DatePicker's keys: arrows by day and week, Page Up and Page Down by month, Home and End to the week's ends, Enter to pick. Escape closes it without changing the period. Focus is back in the field either way.
- Named periods sit beside the calendar and set the period in one press. The one that matches the period says it is pressed.
- The period is said in words under the field: 1 to 31 October 2026, 31 days. With compare, it says what it is compared with, as a Delta does: vs 1 to 30 September 2026. The words are read with both dates, and spoken when the period changes, never on load.
- Two months sit side by side when the screen has room, one when it does not. The calendar footer says what to do next: Choose the last day.

## States

- Empty, a first day only (it asks for the last), a whole period, choosing in the calendar with a preview, a named period pressed, an end before the start, invalid and disabled.

## Copy

- Named periods are what people call them: This month, Last 30 days, Last financial year.
- The words use "to" between the days, never a dash, and count the days: 1 day, 31 days.

## Rules

- One date: a DatePicker. A period of whole months only (a report by month): a Select of months.
- Give named periods for the periods the product's reports use. The value is always yyyy-mm-dd; only what people read and type follows the locale.

## Accepted

- Two months or one depends on the screen's width, not the field's: the calendar opens over the page in a portal, so the screen is the room it has (CONVENTIONS.md asks components to size by their container; a portal's container is the screen).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Report period">
<x-import component-from-global-scope="Jiffi.DateRangePicker" default-value="{{october}}" compare="previous" name="report"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Leave" hint="Your first and last days away.">
<x-import component-from-global-scope="Jiffi.DateRangePicker" ></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Stay">
<x-import component-from-global-scope="Jiffi.DateRangePicker" default-value="{{arriving}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Sales period">
<x-import component-from-global-scope="Jiffi.DateRangePicker" default-value="{{quarter}}" compare="year"></x-import>
</x-import>
</div>
```

## Scripted checks

- Two picks make the period, the calendar closes at once, focus is back in the field, and the field says it in words
- A second pick before the first swaps them, and the days the period would take are previewed as the person moves
- Escape closes the calendar without changing the period, focus is back in the field, and a second Escape reaches the page
- Typed dates work, a first day alone asks for the last, and an end before the start is caught on leaving
- The words are read with both dates, and live, so a change is spoken and the load is not
- A named period sets the period in one press, closes the calendar, and says it is pressed
- Two months side by side when the screen has room, one when it does not
- A period's days hold their colours in both themes: ends in the primary fill, the middle a band with readable text
- Touch: 44px days and a 40px calendar button
- Forced colours keep the period's ends filled and its middle edged
- Drawn open for a design, it is a still picture: no focus guards, and nothing in it takes focus
