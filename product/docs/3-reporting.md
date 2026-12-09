# Reporting and data

Jiffi products exist to make a business make sense, so figures carry most of the weight. A report earns its place by answering one question fast: are we on track, what changed, and what needs a person.

## Start with the question

Write the question the screen answers before choosing a chart ("Are we billing the hours we work?"). The form follows the job:

| The job | Use | Component |
| --- | --- | --- |
| One headline number and its change | A figure, not a chart | MetricCard |
| Change over time | Line | LineChart |
| Compare amounts across a few categories or days | Vertical bars | BarChart |
| Rank named things (clients, sites, people) | Horizontal bars, sorted | HBarChart |
| Parts of one whole, five parts or fewer | One segmented bar | ShareBar |
| A trend beside a figure or in a row | Sparkline | Sparkline |
| Exact values people will check or export | A table | DataTable |
| Progress toward a known end | A bar with the numbers in words | Progress |

We do not use pies, donuts, gauges, 3D, radar charts or two y-axes. Two measures with different scales get two charts, or are indexed to a common base.

## Metric cards

- **The label says exactly what is counted:** "Billable hours, approved", not "Hours".
- **The value** is `kpi` (32px Satoshi Bold) with tabular figures, rounded for reading: $128K in a card, $128,412.50 in the table.
- **The Delta** says the direction and whether it is good (`goodWhen="down"` for costs, overdue amounts and churn), and the comparison is always written beside it: "vs September". A change in a rate is in points ("3 pts"), never a percent of a percent. Screen readers hear the judgement in words: "Down 3 pts, worse vs September".
- **Optional:** a Sparkline for the trend, or a Progress bar against a target.
- **The footnote** says what is left out: "Excludes leave and public holidays."
- Two to four per row; at most one `hero` card.
- **When a source is down**, the card shows `unavailable` with when it last answered. Never a zero you did not measure. While loading, it shows a skeleton the size of the figure.

## Colour in charts

| Slot | Light | Dark | Family |
| --- | --- | --- | --- |
| `series-1` | #397be9 | #4a91f8 | Jiffi blue, always first |
| `series-2` | #ba8900 | #bd8c00 | Yellow, darkened to work as a mark |
| `series-3` | #079e92 | #1aa598 | Peppermint, as teal |
| `series-4` | #7e50d1 | #916cdf | Lavender, as violet |
| `series-5` | #e4583a | #e05d40 | Coral |
| `series-6` | #0e9cc4 | #139ec6 | Sky |

- **Fixed order, never by rank.** The first series is always `series-1`, the second `series-2`. A seventh folds into "Other", or the chart splits into small multiples.
- **Colour follows the thing.** Once [Harbour Foods] is blue, it stays blue on every chart and after every filter. Filtering never repaints the survivors.
- **Checked, not guessed.** Every slot passes 3:1 on `surface` in both themes. All six pass the colour-blind and normal-vision separation checks for neighbouring series. Slots 1 to 3 pass for every pair, so a chart where any series can sit beside any other (scatter, bubble, a legend people cross-check) stops at three.
- **Four or more series** need a second signal: a direct label at the end of each line or segment, a legend in plot order, and 2px gaps between stacked parts.
- **Comparisons are grey and dashed:** last period, a target or a forecast use `chart-compare` (#83829c light, #7d7aad dark, 3:1 or better on `surface`).
- **Status colours are reserved.** `success`, `warning` and `danger` mean good, watch and bad, never "series 4". They always come with a word or an icon.
- **Sequential data** (one measure, light to dark, as on a heat grid) uses the blue ramp from `brand-blue-tint-3` to `link`. **Diverging data** (above and below a target) uses `series-1` blue and `series-5` coral either side of a grey middle, never the status colours.
- **Text never takes a series colour.** Values, labels and legends use `text`, `text-muted` and `text-subtle`; a coloured mark beside the label carries the identity.

## Marks and anatomy

- Lines 2.25px with round joins and caps; hover markers 9px across with a 2px `surface` ring so they read over the line.
- Bars up to 26px wide with 4px rounded data ends, anchored square to the baseline; 2px `surface` gaps between stacked parts and neighbouring bars.
- Gridlines in `chart-grid`, horizontal only. Axis labels 11px Satoshi Medium in `text-subtle` with tabular figures. Y-axes start at zero for bars.
- Axis values compact ($36K, 1.2K h); hover and tables exact.
- One series needs no legend (the title names it). Two or more always have one, and two to four are labelled directly as well: lines at their ends, stacked bars beside the last bar (the components do this when there is room; `labels="none"` turns it off). Grouped bars rely on the legend and the hover. Five or more series is too many for one chart: split it.
- Label selectively: the latest point, the peak, the one that needs a person. Never a number on every bar.

## Interaction

- Every chart has a hover layer: a crosshair and one tooltip listing every series on line charts, a tooltip per bar on bar charts. Hit areas are larger than the marks, and the tooltip stays inside the plot, beside the mark, so it never covers the title.
- The plot takes keyboard focus. Left and Right move through the points and show the same tooltip.
- Tooltips show the exact value, the period and the comparison: "Tue 14 Oct · 312 h · vs 296 h last week".
- Filters and the period control sit in one row above the charts they change, and every chart on the page follows them.
- Every chart can be read as a table. The components carry a hidden data table for screen readers; when people need to check figures, show the breakdown below the chart or a "View as table" toggle. The accessible name states the takeaway (`title` plus `summary`): "Billable hours, last 12 weeks. Up 8% on the previous 12."

## Chart states

| State | What shows |
| --- | --- |
| Loading | A skeleton the size of the chart |
| No data for the period | A dashed box: "No data for this period." (or your `empty` text) |
| Could not load | The reason and the source, announced: "Xero didn't answer. These figures are from 9:42 am." |
| Missing values | Skipped: lines break at the gap, bars are left out, the tooltip says "No data". Never drawn as zero. |
| Negative values | Below a darker zero line, with the rounded end on the data side |

## Tables of figures

- Numbers right-aligned with tabular figures; text left-aligned. Units in the column head where they repeat ("Hours"), currency symbols in the cells.
- Totals in the footer row in `heading-sm`.
- A missing value stays blank and reads "No value" to screen readers. When missing means something, set the column's `empty` text ("Not set", "None") and it shows in `text-subtle`. A real zero is 0.
- Exact values here. Cards round; tables don't.

## Periods and time

- **Financial year** runs 1 July to 30 June, named by the year it ends: FY26.
- **Weeks start on Monday.** Pay periods follow the client's own cycle, labelled by their dates: "Pay period 6 to 19 Oct".
- **Comparisons are like for like:** this month to date against the same days last month, not the whole of last month.
- **Time zones:** report in the business's own zone, and name it when people span states.

## Freshness and trust

- Every figure says where it came from and when: "Updated 9:42 am from Xero" under the header or in the card footnote.
- Data older than its normal sync turns into a `warning` Badge ("Stale") with Sync now.
- When a source is down, keep the last good figures, mark them with their time, and say so in a Banner. Never show a zero you did not measure.
- Anything the assistant calculated carries the `ai` tone and its sources.
- **Real or labelled.** Demo and seeded workspaces, and every design, show SampleBadge beside the page title, and invented names go in square brackets ("[Harbour Foods]"). We never show invented figures as if they were real.

## Numbers

`Jiffi.formatNumber(value, style)` formats in en-AU. Use it, or `Intl.NumberFormat('en-AU')` with the same options in production.

| Style | Example | Where |
| --- | --- | --- |
| `number` | 1,284 | counts |
| `currency` | $36,120, $2,490.50 | tables, detail, exports: exact, with cents only when there are cents |
| `compact` | 1.3K | axes, dense cards |
| `compact-currency` | $36K, $1.3M | metric cards, axes |
| `percent` | 12.5% | rates; takes percentage points (12.5 means 12.5%), never a fraction |
| `points` | 3 pts | a change in a rate |
| `hours` | 37.75 h | time worked, up to 2 decimals |

Cards and axes round (the compact styles). Tables, detail views and exports stay exact. The starter's `lib/format.ts` produces the same output as `Jiffi.formatNumber` for every style (checked across 119 cases), so a figure reads the same on the canvas and in the product.

## Exports

- CSV or XLSX named for what and when: `timesheets-2026-10-14.csv`.
- Exports contain exact values and the same column names as the screen.
- A printed or PDF report carries the product lockup, the period, the source and the time it was produced.
