# Delta

Change against a comparison, as an arrow and a value, read as the whole judgement.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number \| null` |  | The change, signed. Missing says so; it is never drawn as zero. |
| `format` | `NumberStyle` | `"percent"` | Any number style, through formatNumber. A change in a rate is points. |
| `goodWhen` | `"up" \| "down" \| "neither"` | `"up"` | Which way is better. Costs, overdue amounts and churn are down. |
| `suffix` | `string` |  | What it is compared with, always: "vs last month". |

## Judgements

| Change | goodWhen | Colour | A screen reader hears |
| --- | --- | --- | --- |
| Up | up | success | Up 6.2%, better vs last month |
| Down | down | success | Down 4.1%, better vs last month |
| Up | down | danger | Up 12%, worse vs last week |
| Any | neither | neutral | Up 2.3% vs last quarter |
| None, after rounding | any | neutral | No change vs last month |

## Behaviour

- Read as the whole judgement: direction, figure, better or worse, and the comparison ("Up 6.2%, better vs last month"). The arrow and the figure are hidden from screen readers, so nothing is read twice.
- Flat is decided on the figure people see: 0.04% shows as 0%, so it reads as no change, not up.

## States

- Better, worse, neither and no change. Every number style. Missing: "No comparison", never 0%.
- Better or worse is a word beside the figure in every mode, before the comparison: colour alone fails anyone who cannot tell success from danger, and whether up is good depends on goodWhen.

## Copy

- The suffix names the comparison: "vs last month", "vs the same week last year", "vs target".

## Rules

- Success when the change is good, danger when bad, neutral when flat or neither. The arrow says which way; the word says whether that is good, and the colour backs it up.
- Always say what it is compared with.
- Costs, overdue amounts and churn are goodWhen="down".
- A change in a rate is in points ("3 pts"), never a percent of a percent.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Delta" value="{{up62}}" suffix="vs last month"></x-import>
<x-import component-from-global-scope="Jiffi.Delta" value="{{down41}}" good-when="down" suffix="vs last month"></x-import>
<x-import component-from-global-scope="Jiffi.Delta" value="{{up12}}" good-when="down" suffix="vs last week"></x-import>
<x-import component-from-global-scope="Jiffi.Delta" value="{{down35}}" suffix="vs last month"></x-import>
<x-import component-from-global-scope="Jiffi.Delta" value="{{up23}}" good-when="neither" suffix="vs last quarter"></x-import>
<x-import component-from-global-scope="Jiffi.Delta" value="{{tiny}}" suffix="vs last month"></x-import>
```

## Scripted checks

- Each delta is read as the whole judgement, and the arrow and figure are not read twice
- Colour follows the judgement, not the direction, in both themes
- A rate changes in points, money and hours go through the formatter
- Forced colours show better or worse as a word, since the colour is gone
- Better or worse shows as a word in every mode, not only in colour, and is never read twice
- A missing value says so and is never drawn as zero
