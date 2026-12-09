# ChartFigure

A chart's frame: a heading that names it, the takeaway in one sentence, the chart, and the same numbers as a hidden table.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | The heading that names the chart, in sentence case. It is the figure's accessible name, and the chart's. |
| `summary` | `string` |  | The takeaway in one sentence: what the reader should see. It is the figure's accessible description, and the chart's. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `2` | The heading's level, so no page or board skips one. |
| `children` | `ReactNode` |  | One chart: BarChart, LineChart, HBarChart or ShareBar. It takes its name and description from the figure. |

## Behaviour

- The figure is named by its heading and described by its takeaway. The chart inside takes the same heading and takeaway as its own name and description, so a screen reader hears the takeaway before the numbers.
- BarChart and LineChart follow with the same numbers as a visually hidden table: the figure's title as its caption, and a first column that names each row. HBarChart and ShareBar print every number in a list a screen reader reads, so they carry no second copy.

## Layout

- A surface with a hairline, the card's radius and shadow, 20px in and 20px between the words and the chart. Under 480px of its own width it tightens to 16px.
- The takeaway is capped at the measure and wraps without leaving one word on its own line.

## Copy

- The heading says what is measured: "Revenue by month", not "Revenue chart".
- The takeaway is one sentence that states the finding: "Revenue has grown every month since February." Never "This chart shows revenue".

## Rules

- Charts sit on a surface, because the series colours are checked at 3:1 against it. Put a chart in a ChartFigure, or in a Card, never straight on the canvas.
- One chart per figure. A figure that needs tabs or a second chart is a page section.
- Never inside a Card: the figure is the card.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ChartFigure" title="Revenue by month" summary="Revenue has grown every month since February, to [$18,240] in June.">
<x-import component-from-global-scope="Jiffi.BarChart" data="{{revenue}}" format="currency" label-heading="Month"></x-import>
</x-import>
```

## Scripted checks

- The heading names the figure and the takeaway describes it
- headingLevel sets the heading's level
- The chart inside takes the figure's heading as its name and the takeaway as its description
- The same numbers follow the chart as a hidden table whose first column names each row
- The chart sits on the surface, and its series colour holds 3:1 against it, in both themes
- Heading and takeaway hold 4.5:1, in both themes
- A narrow figure tightens to 16px by its own width, not the window's
