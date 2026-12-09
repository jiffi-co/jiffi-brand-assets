# ShareBar

Shares of a whole as one segmented bar, with a legend that prints every share.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `data` | `Array<{ label: string; value: number \| null; color?: ChartSlot }>` |  | The parts of one whole, in a fixed order, never by size. Zero and negative values are left out. null or missing is no data, and the legend says so. A seventh part and beyond fold into Other. |
| `format` | `NumberStyle` | `"number"` | The style for each part's value in the legend, printed exact beside its share. |
| `title` | `string` |  | What the whole is: the legend's accessible name. Inside a ChartFigure, the figure's heading does this. |
| `summary` | `string` |  | The takeaway in one sentence: the legend's accessible description. Inside a ChartFigure, the figure's takeaway. |
| `state` | `"ready" \| "loading" \| "empty" \| "error"` | `"ready"` | loading shows a skeleton bar and legend. empty and error show their message in their place. |
| `empty` | `string` | `"No data for this period."` | What the empty state says. It shows by itself whenever there is nothing to share out. |
| `error` | `string` |  | What the error state says. Name the system that failed. |
| `onRetry` | `() => void` |  | Adds Try again to the error state. |

## Behaviour

- The legend is the text alternative: a list a screen reader reads, each part with its share and value ("Card: 54%, $6,480.50"). The bar is hidden from it.
- It takes no focus: every share is printed, so there is no tooltip to open.

## Layout

- One 16px bar across the width, its outer ends rounded, with 2px gaps in the surface colour between parts. The legend wraps under it.
- Under 400px of its own width the legend becomes a column, the share and value right-aligned.

## States

- loading shows a skeleton bar and legend. empty shows its message by itself, and so does a whole with nothing above zero. error shows its message, with Try again when onRetry is given.
- A part with no data is listed as No data and takes no space in the bar.

## Rules

- It replaces pie and donut charts, which the system does not use. Five parts or fewer reads best. A seventh and beyond fold into a grey Other.
- Shares are printed to one decimal place and always add up to exactly 100%: the largest remainders round up.
- Slots follow the order given, before anything is left out, so a part never changes colour when another drops to zero. Pin `color` to keep a part's slot across charts.
- Text never takes a series colour: the swatch beside the name carries it.

## Review

- Charts had no text alternative (round 3). Here the printed legend is the alternative.
- Chart text fell under 4.5:1 in dark (round 4): the legend is measured in both themes.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ChartFigure" title="Payments by method" summary="Card is more than half of this month's payments.">
<x-import component-from-global-scope="Jiffi.ShareBar" data="{{methods}}" format="currency"></x-import>
</x-import>
```

## Scripted checks

- The legend prints every share and value, and a screen reader reads it as a list named by the figure
- Shares add up to exactly 100%, and each part's width is its share
- Zero is left out, missing says No data, and a seventh part folds into Other
- Slots follow the order given, so a part keeps its colour when another drops to zero
- Legend text holds 4.5:1 against the surface, in both themes
- In a narrow container the legend becomes a column, by its own width
- Loading, empty and error render in the bar's place
- Under reduced motion the loading skeleton holds still
- In forced colours the parts keep their colours, and the legend takes the system's
