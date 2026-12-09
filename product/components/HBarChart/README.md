# HBarChart

A ranked top N with direct labels and values: the clearest way to compare named things.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `data` | `Array<{ label: string; value: number \| null }>` |  | The named things and their values, in any order: the chart sorts them descending. null or missing is no data, said in words and drawn as no bar. |
| `format` | `NumberStyle` | `"number"` | The style for the printed values. Exact: they are the numbers a screen reader hears. |
| `max` | `number` |  | The value a full-length bar stands for, such as 100 for percentages. Defaults to the largest value. |
| `color` | `ChartSlot` | `1` | The series slot for the bars, 1 to 6. Other is always grey. |
| `title` | `string` |  | What the list ranks: its accessible name. Inside a ChartFigure, the figure's heading does this. |
| `summary` | `string` |  | The takeaway in one sentence: the list's accessible description. Inside a ChartFigure, the figure's takeaway. |
| `state` | `"ready" \| "loading" \| "empty" \| "error"` | `"ready"` | loading shows skeleton rows. empty and error show their message in their place. |
| `empty` | `string` | `"No data for this period."` | What the empty state says. It shows by itself whenever there is no data. |
| `error` | `string` |  | What the error state says. Name the system that failed. |
| `onRetry` | `() => void` |  | Adds Try again to the error state. |

## Behaviour

- An ordered list to a screen reader, each label read with its value: "[Northside Plumbing]: $21,480.50". The bars are hidden from it.
- It takes no focus: every label and value is printed, so there is nothing for the keyboard to reveal and no tooltip to open.

## Layout

- Labels in a column up to 40% of the width, wrapping rather than cut short. Each value sits 8px past its bar's tip, and the scale leaves room for the widest one.
- Under 480px of its own width, each label moves above its bar.

## States

- loading shows five skeleton rows. empty shows its message by itself. error shows its message, with Try again when onRetry is given.
- A missing value says No data and draws no bar, and sorts last. A real zero prints 0.

## Rules

- Sorted descending, ten rows at most: the rest folds into a grey Other row with its count. When the rest matters, link to the full table beside the chart.
- One colour for every bar, series-1 by default: the length carries the value, so colour never ranks.
- Bars are 12px with a 4px rounded tip, square at the baseline. Negative values extend left of a zero line.
- Pass `max` when the values have a known ceiling, such as utilisation out of 100%.

## Review

- Charts drew missing data as zero, and negative values vanished (round 1).
- Charts had no text alternative (round 3). Here the printed list is the alternative.
- Chart text fell under 4.5:1 in dark (round 4): labels and values are measured in both themes.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ChartFigure" title="Top clients by revenue" summary="[Northside Plumbing] brought in more than the next two clients together.">
<x-import component-from-global-scope="Jiffi.HBarChart" data="{{clients}}" format="currency"></x-import>
</x-import>
```

## Scripted checks

- An ordered list to a screen reader, named by the figure, each label read with its value
- Sorted descending, whatever order the data came in, with the longest bar for the largest
- Each value sits 8px past its bar's tip
- Ten rows at most: the rest folds into a grey Other row
- A missing value says No data and draws no bar, a real zero prints 0, and a full bar stands for max
- Negative values extend left of a zero line, with their value on the left
- Labels and values hold 4.5:1 against the surface, in both themes
- In a narrow container each label sits above its bar, by its own width
- Loading, empty and error render in the list's place
- Under reduced motion the loading rows hold still
- In forced colours the bars keep their colour, and the text takes the system's
