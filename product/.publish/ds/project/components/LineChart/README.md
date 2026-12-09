# LineChart

A trend over time, with an optional comparison series.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `data` | `Array<{ label: string; value: number \| null } \| { label: string; values: Record<string, number \| null> }>` |  | One item per period, oldest first. null or a missing key is no data: the line breaks there, never dropping to zero. |
| `series` | `Array<{ key: string; label: string; color?: ChartSlot; compare?: boolean }>` |  | The series in `values`. Slots go series-1 to series-6 in this order, never by rank. `color` pins a slot. `compare` draws the series grey and dashed in chart-compare. |
| `area` | `boolean` | `false` | A light fill under the first series. The scale then starts at zero, because the fill stands for an amount. |
| `labels` | `"auto" \| "end" \| "none"` | `"auto"` | auto names two to four lines at their ends, end names every line, none leaves it to the legend. |
| `title` | `string` |  | What the chart shows: its accessible name and the hidden table's caption. Inside a ChartFigure, the figure's heading does this. |
| `summary` | `string` |  | The takeaway in one sentence: the chart's accessible description. Inside a ChartFigure, the figure's takeaway. |
| `state` | `"ready" \| "loading" \| "empty" \| "error"` | `"ready"` | loading shows a skeleton the chart's size. empty and error show their message in its place. |
| `empty` | `string` | `"No data for this period."` | What the empty state says. It shows by itself whenever there is no data. |
| `error` | `string` |  | What the error state says. Name the system that failed and what happens next. |
| `onRetry` | `() => void` |  | Adds Try again to the error state. |
| `height` | `number` | `240` | The chart's height in px, period labels included. The legend sits above it. |
| `format` | `NumberStyle` | `"number"` | The exact style for the tooltip, the announcement and the hidden table. |
| `axisFormat` | `NumberStyle` |  | The rounded style on the axis. Defaults to the compact form of format. |
| `labelHeading` | `string` | `"Period"` | The hidden table's first column heading, such as Month. |

## Behaviour

- The plot takes focus. Left and Right step through the points, Home and End jump to the ends, and Escape hides the tooltip. Each step moves the crosshair, shows every series at that point, and is announced through a polite live region: "Jun: This year $20,400.50, Last year $17,300. 12 of 12."
- The pointer snaps to the nearest point anywhere over the plot and announces nothing. A tap shows it on a touch screen.
- Screen readers hear the plot's name, the title, then its description: the takeaway and the keys to use. Every number is in the hidden table.

## Layout

- Fills its container's width and measures it, never the window. Period labels thin out from the latest one back, so neighbours keep 8px apart.
- Two to four lines are named at their ends as well as in the legend, down to 280px wide, while the plot keeps 55% of the width. Names that would collide spread apart with a leader line back to their point.

## States

- loading shows a skeleton area the chart's height. empty shows its message by itself in the chart's box. error shows its message, with Try again when onRetry is given, and is announced only when it arrives while the person is there.
- A missing value breaks the line and says No data in the tooltip, the announcement and the table. A point with no neighbour on either side still shows, as a dot.

## Copy

- The tooltip leads with each value, then its series, under the period: "$20,400.50 This year".

## Rules

- Lines are 2.25px with round joins. The latest point of each series is marked. Values are not printed along the line.
- A comparison (last period, a target) is always grey and dashed, in chart-compare, and drawn under the series.
- The scale holds zero under an area, across negatives, and when the values sit near zero, with a zero line darker than the grid. Otherwise it fits the values, so a trend is not flattened against the floor. Bars always start at zero. Lines need not.
- Five or more lines is too many for one chart: split it. A seventh series folds into Other, which only makes sense for amounts.
- Sit it on a surface: a ChartFigure or a Card.

## Review

- Charts drew missing data as zero, and negative values vanished (round 1).
- Charts had no keyboard focus and no text alternative (round 3).
- Axis labels fell to 3.07:1 in dark when a chart library renamed its tick element, and neither axe nor the token audit reads SVG text (round 4). The text here is measured in both themes by its own check.
- The formatter showed 0.8% as 80% (round 1): a percent series must print 0.8%.

## Accepted

- The plot is role application with the role description chart, so arrow keys reach it while a screen reader is in browse mode. Its description says which keys to use.
- In forced colours the lines keep their series colours, while text, gridlines and the zero line take the system's colours. The comparison takes the system's text colour, still dashed, so it stands clear of the gridlines.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ChartFigure" title="Bookings per week" summary="Bookings have more than doubled in twelve weeks, to [264] last week.">
<x-import component-from-global-scope="Jiffi.LineChart" data="{{bookings}}" area="{{yes}}" label-heading="Week"></x-import>
</x-import>
```

## Scripted checks

- Left and Right step through the points and announce every series at each, and Home and End jump to the ends
- The tooltip shows every series at the point, stays inside the plot, and Escape hides it
- The hidden table carries every number exactly
- A comparison is grey and dashed, under the series
- Two to four lines are named at their ends, down to 280px
- A missing value breaks the line and is never drawn as zero
- Negative values dip below a zero line darker than the grid, and percent is printed as given
- A fitted scale for values far from zero, and zero under an area
- Axis and label text hold 4.5:1 against what is behind it, in both themes
- Period labels thin out in a narrow container, keep the latest, and never overlap
- Loading, empty and error render in the chart's place
- Under reduced motion the loading skeleton holds still
- In forced colours the lines keep their colours, and text and gridlines take the system's
- A tap shows the tooltip on a touch screen
