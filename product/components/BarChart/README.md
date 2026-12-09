# BarChart

Amounts across categories or days, grouped or stacked.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `data` | `Array<{ label: string; value: number \| null } \| { label: string; values: Record<string, number \| null> }>` |  | One item per category or day. null or a missing key is no data: the bar is skipped, never drawn as zero. |
| `series` | `Array<{ key: string; label: string; color?: ChartSlot; compare?: boolean }>` |  | The series in `values`. Slots go series-1 to series-6 in this order, never by rank. `color` pins a slot so a thing keeps its colour. A seventh series folds into Other. `compare` draws a grey dashed marker. |
| `stacked` | `boolean` | `false` | One bar per category, the series stacked in it. Only when the parts make a whole. |
| `labels` | `"auto" \| "end" \| "none"` | `"auto"` | For a stack: auto names two to four stacked series beside the last bar, end names every one, none leaves it to the legend. |
| `title` | `string` |  | What the chart shows: its accessible name and the hidden table's caption. Inside a ChartFigure, the figure's heading does this. |
| `summary` | `string` |  | The takeaway in one sentence: the chart's accessible description. Inside a ChartFigure, the figure's takeaway. |
| `state` | `"ready" \| "loading" \| "empty" \| "error"` | `"ready"` | loading shows a skeleton the chart's size. empty and error show their message in its place. |
| `empty` | `string` | `"No data for this period."` | What the empty state says. It shows by itself whenever there is no data. |
| `error` | `string` |  | What the error state says. Name the system that failed and what happens next. |
| `onRetry` | `() => void` |  | Adds Try again to the error state. |
| `height` | `number` | `240` | The chart's height in px, category labels included. The legend sits above it. |
| `format` | `NumberStyle` | `"number"` | The exact style for the tooltip, the announcement and the hidden table. |
| `axisFormat` | `NumberStyle` |  | The rounded style on the axis. Defaults to the compact form of format: currency becomes compact-currency, number becomes compact. |
| `labelHeading` | `string` | `"Category"` | The hidden table's first column heading, such as Month. |

## Behaviour

- The plot takes focus. Left and Right step through the bars, Home and End jump to the ends, and Escape hides the tooltip. Each step shows the tooltip and is announced through a polite live region: "Jun: Online 205, Phone 80, Walk-in 36, total 321. 6 of 6."
- The pointer shows the same tooltip and announces nothing. A tap shows it on a touch screen. The hit area is the whole category band, not the bar.
- Screen readers hear the plot's name, the title, then its description: the takeaway and the keys to use. Every number is in the hidden table, whose first column names each row.

## Layout

- Fills its container and measures it, never the window. The gutter fits the widest tick, bars stay 26px at most, and category labels thin out so neighbours keep 8px apart.
- Direct labels sit beside the last bar, spread apart with leader lines when parts are thin. They drop out under 280px, or when they would squeeze the plot below 55% of the width. The legend always stays.

## States

- loading shows skeleton bars the chart's height, and says "Loading" and the title once to screen readers. empty shows its message by itself, in the chart's box. error shows its message, with Try again when onRetry is given. It is announced only when it arrives while the person is there.
- A missing value has no mark, and says No data in the tooltip, the announcement and the table. A real zero is a flat mark on the baseline, so the two never look alike.

## Copy

- The tooltip leads with the value, then the series: "$12,400.50 This year". The period heads it.
- Empty names the period: "No invoices in this period." Error names the system: "[Accounting system] is not responding."

## Rules

- Stack only when the parts make a whole. Bars up to 26px wide, with 4px rounded data ends, square at the baseline, and 2px gaps between stacked parts.
- The scale always starts at zero and runs below it for negatives, which hang below a zero line darker than the grid. Horizontal gridlines only, one axis only.
- Values are rounded on the axis and exact in the tooltip and the hidden table. They are not printed on the bars.
- Series colours go series-1 to series-6 in order and follow the thing. Text never takes a series colour. A comparison is a grey dashed marker in chart-compare.
- Sit it on a surface: a ChartFigure or a Card.

## Review

- Charts drew missing data as zero, and negative values vanished (round 1).
- Charts had no keyboard focus and no text alternative (round 3).
- Axis labels fell to 3.07:1 in dark when a chart library renamed its tick element, and neither axe nor the token audit reads SVG text (round 4). The text here is measured in both themes by its own check.
- The formatter rounded cents away (round 1): the hidden table must carry $12,400.50, not $12,401.

## Accepted

- The plot is role application with the role description chart, so arrow keys reach it while a screen reader is in browse mode. Its description says which keys to use.
- Drawn in SVG by the system, not a chart library: the canvas bundle stays light, and the text alternative and contrast are ours to prove.
- In forced colours the bars keep their series colours, while text, gridlines and the zero line take the system's colours.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ChartFigure" title="Revenue by month" summary="Revenue has grown every month since February, to [$18,240] in June.">
<x-import component-from-global-scope="Jiffi.BarChart" data="{{revenue}}" format="currency" label-heading="Month"></x-import>
</x-import>
```

## Scripted checks

- An error already there on arrival is quiet, and one that arrives while the person is there is announced
- Left and Right step through the bars and announce each one, and Home and End jump to the ends
- The focused bar shows its tooltip inside the plot, and Escape hides it
- Hovering a stack shows every series at that bar, and the total
- The hidden table carries every number exactly, cents included
- A stack's table adds the total, and its series are named beside the last bar
- A missing value is never drawn as zero, and a real zero is a flat mark on the baseline
- A missing bar in a group is skipped, and the target is a grey dashed marker
- Negative values hang below a zero line darker than the grid
- Axis and label text hold 4.5:1 against what is behind it, in both themes
- Category labels thin out in a narrow container and never overlap
- On its own, the chart is named by its title and described by its summary
- Loading, empty and error render in the chart's place
- Under reduced motion the loading skeleton holds still
- In forced colours the bars keep their colours, and text and gridlines take the system's
- In forced colours a comparison marker takes the system's text colour, so it stands clear of the gridlines
- A tap shows the tooltip on a touch screen, and lifting the finger leaves it there
- Keyboard focus on the plot shows the system's outline
