# MetricCard

A headline figure: its label, the value, a delta with its comparison, an optional trend and a footnote.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | Says exactly what is counted. It is the card's heading. |
| `value` | `number \| string \| null` |  | The figure, through the formatter, a number given as text too. Text that is not a number ("7 of 8") shows as written. Missing says No data; it is never drawn as zero. |
| `format` | `NumberStyle` | `"number"` | The number style. Rounded for reading on a card: compact-currency shows $18K. |
| `delta` | `number \| null` |  | The change, signed. Left out, no delta shows; null says No comparison. |
| `deltaFormat` | `NumberStyle` | `"percent"` | percent, or points for a rate: a change in a rate is never a percent of a percent. |
| `goodWhen` | `"up" \| "down" \| "neither"` | `"up"` | Which way is better. Costs, overdue amounts and churn are down. |
| `context` | `string` |  | What the change is against, always: "vs last month". It belongs to the delta and shows only beside one: with no delta it shows nothing. footnote is the line that always shows. |
| `trend` | `Array<number \| null>` |  | A trend, oldest first, drawn as a Sparkline. null breaks the line. |
| `trendLabel` | `string` |  | The trend in words, for screen readers. Without it the sparkline is decoration. |
| `footnote` | `ReactNode` |  | What is left out, at the foot of the card. |
| `hint` | `ReactNode` |  | A definition behind an info button beside the label, a Toggletip: a press, a tap or Enter opens it and reads it out. |
| `hintLabel` | `string` | `"About [label]"` | The info button's name. |
| `hintOpen` | `boolean` |  | Design mode: shows the hint open, in place, for a board. |
| `hero` | `boolean` | `false` | The headline figure of its row: a bolder label in text-strong and a wider trend. One per row at most. |
| `state` | `"ready" \| "loading" \| "unavailable"` | `"ready"` | Design mode as well as live: loading keeps the label and waits as a skeleton; unavailable says its source is down. |
| `unavailableText` | `ReactNode` | `"Its source is not responding."` | When unavailable: which source is down, and when it last answered. |
| `unavailableLabel` | `string` | `"Unavailable"` | When unavailable: the brand's own status word for it, so the card never says two words for one state. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The label's heading level: a row of figures usually sits under a section heading. |

## Behaviour

- The label is a heading, an h3 unless headingLevel says otherwise, so a screen reader can move figure to figure.
- hint is a Toggletip behind an info button named "About [label]". Hover shows it after 150ms. A press, a tap or Enter opens it and reads it out; Escape or a press elsewhere closes it, and focus stays on the button.
- The delta is read as the whole judgement: "Up 6.2%, better vs last month". A trend with trendLabel is read in words; without one it is hidden.
- context is the delta's comparison and shows only beside a delta. A card with no delta that needs a line under its figure uses footnote, which always shows.
- A number given as text goes through the formatter, as a number does. Text that is not a number, a figure the product wrote in words such as "7 of 8", shows as written; before, it read No data.

## Layout

- The figure shrinks with its card, never the window: kpi, and kpi-sm in a card under 200px wide. Figures are the body face's kpi styles in tabular figures, the hero's too: the display face never sets a number.
- Every card keeps a 20px inset whatever its width, and a hero's trend is wider but no taller than the figure's line, so labels, figures and deltas line up along a row of cards of different widths.
- The trend sits beside the figure while there is room and drops under it when there is not.
- The card fills its cell, and the footnote sits at its foot, so footnotes line up along a row.

## States

- Ready, loading and unavailable. Loading keeps the label, waits as a skeleton in the figure's shape and says so once. Unavailable shows Unavailable and which source is down, never a zero nobody measured.
- A missing figure in a ready card says No data.

## Copy

- The label says exactly what is counted: "Net revenue, before GST", never "Revenue".
- The footnote says what is left out: "Excludes invoices still in draft."
- Unavailable names the source and when it last answered: "[Bank feed] is not responding. Last answered at 9:42 am."

## Rules

- Two to four in a row, and one hero per row at most. Tabular figures.
- Rounded for reading on a card ($18K), exact in a table.
- When a source is down, show unavailable and when it last answered, never a zero nobody measured.

## Review

- The hint could not be opened on touch (round 4): a check taps it open on a touch screen.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; width: 100%;">
<x-import component-from-global-scope="Jiffi.MetricCard" label="Net revenue" value="{{revenue}}" format="compact-currency" delta="{{d62}}" context="vs last month" trend="{{revenueTrend}}" trend-label="Up most weeks since [April]" hint="Paid invoices less refunds and credit notes, before GST." footnote="Excludes invoices still in draft."></x-import>
<x-import component-from-global-scope="Jiffi.MetricCard" label="Overdue invoices" value="{{overdue}}" format="compact-currency" delta="{{dm12}}" good-when="down" context="vs last month" footnote="Unpaid 30 days or more after the due date."></x-import>
<x-import component-from-global-scope="Jiffi.MetricCard" label="Collected on time" value="{{rate}}" format="percent" delta="{{d18}}" delta-format="points" context="vs last quarter" footnote="Paid by the due date, this quarter."></x-import>
</div>
```

## Scripted checks

- The figure goes through the formatter, rounded for reading, in tabular figures
- The change is read as the whole judgement, with what it is compared with
- The label is the card's heading, an h3 unless told otherwise
- Enter opens the hint and reads it out; Escape closes it and focus stays on its button
- The hint opens on a tap, on a touch screen, where its button is 40px
- A missing figure says No data, never zero
- A figure in words shows as written, a number given as text is formatted, and context shows only beside a delta
- Unavailable says which source is down and when it last answered, with no figure
- Loading keeps the label, says so once, and waits as a skeleton
- The figure shrinks with its card, not the window
- The hero leads its row with a bolder label and a wider trend, its figure on the others' line
- The label is text-muted and the figure text-strong, in both themes
- Forced colours take the delta's colour away, and its judgement still shows as a word
- Reduced motion stands the skeleton still
- Shown open for a design, the hint takes no focus, no key and no tab stop
