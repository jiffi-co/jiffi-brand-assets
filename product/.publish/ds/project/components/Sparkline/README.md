# Sparkline

A tiny trend with its last point marked, inside a MetricCard or a table cell.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `data` | `Array<number \| null>` |  | The trend, oldest first. null breaks the line. Nothing is drawn as zero. |
| `width` | `number` | `96` | Width in px. |
| `height` | `number` | `28` | Height in px. |
| `color` | `ChartSlot` | `1` | The series slot, 1 to 6. Keep it series-1: the Delta beside it says whether the trend is good. |
| `label` | `string` |  | The trend in words. With it the sparkline is an image with that name. Without it, it is decoration that screen readers skip. |
| `state` | `"ready" \| "loading" \| "empty" \| "error"` | `"ready"` | loading shows a skeleton its size. empty and error keep its space, draw nothing, and say so in its name. |

## Behaviour

- Without a label it is hidden from screen readers, because the figure beside it carries the meaning. With one it is an image named by it: "Revenue rose over 12 weeks, from [$9.8K] to [$18.2K]".
- It takes no focus and has no tooltip.

## Layout

- A fixed size, 96 by 28 by default, with 4px inside so the end point is never clipped. The scale fits the values: no axes, no zero.

## States

- loading is a skeleton its size, which holds still under reduced motion. empty and error keep the space and draw nothing. A labelled sparkline adds "no data" or "could not load" to its name.
- null breaks the line. A point with no neighbour still shows, as a dot.

## Rules

- It supports a figure and never stands in for one: put the number and its Delta beside it.
- Keep it in series-1. A trend is never coloured red or green: the Delta says whether it is good.
- The last point is marked with a dot in a ring of the surface colour.

## Review

- Charts drew missing data as zero (round 1).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: flex; flex-wrap: wrap; gap: 40px; align-items: center; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 20px 24px;">
<x-import component-from-global-scope="Jiffi.Sparkline" data="{{trend}}"></x-import>
<x-import component-from-global-scope="Jiffi.Sparkline" data="{{trend}}" width="{{w160}}" height="{{h40}}" label="Revenue rose over 12 weeks, from [$9.8K] to [$18.2K]"></x-import>
</div>
```

## Scripted checks

- Without a label it is hidden from screen readers, and with one it is an image with that name
- null breaks the line, a lone point is a dot, and nothing is drawn as zero
- The last point is marked, in series-1
- Loading is a skeleton its size that holds still under reduced motion, and empty keeps its space and says so
- In forced colours the line keeps its colour
