# Progress

Progress toward a known end, with an optional target marker.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | What is progressing. Shown above the bar, and the bar's accessible name. |
| `value` | `number \| null` |  | How far along, from 0 to max. Missing says so; it is never drawn as zero. |
| `max` | `number` | `100` | The end. |
| `target` | `number` |  | A marker on the bar, in the same units as value. |
| `targetLabel` | `string` |  | What a screen reader hears for the target. "Target 90%" by default. |
| `tone` | `"success" \| "warning" \| "danger" \| "info" \| "brand"` | `"brand"` | The bar's colour. Each holds 3:1 against the track in both themes. Brand draws in the primary colour, because a light brand fill cannot hold 3:1 on a light track. |
| `indeterminate` | `boolean` | `false` | An unknown length: a sweep, never a made-up percentage. |
| `showValue` | `boolean` | `false` | Shows valueLabel beside the label. |
| `valueLabel` | `string` |  | The value in words, shown and read: "34 of 40 h". The percentage by default. |
| `size` | `"sm" \| "md"` | `"md"` | A 4 or 8px bar. |

## Behaviour

- A progressbar named by its label. It passes value and max through to screen readers, which hear valueLabel, and the target as a description.
- An unknown length has no value at all, so nothing reads a percentage that is not real.

## States

- Five tones. With and without a target. Indeterminate. Missing: "Not available".
- Reduced motion: the sweep slows right down instead of stopping, so it never looks like a hang. The fill no longer glides.
- Forced colours: the track gets an edge, the fill is drawn in the highlight colour, and the target marker stays.

## Copy

- Say the numbers in words beside it: "34 of 40 h", "92 of 100 GB".

## Rules

- An unknown length is indeterminate, never a made-up percentage.
- Content that is loading takes a Skeleton; a wait on another system takes a LoadingState.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Progress" label="Hours this week" value="{{h34}}" max="{{h40}}" target="{{h36}}" target-label="Target 36 h" show-value="{{yes}}" value-label="34 of 40 h"></x-import>
<x-import component-from-global-scope="Jiffi.Progress" label="Invoices sent" value="{{s18}}" max="{{s18}}" tone="success" show-value="{{yes}}" value-label="18 of 18"></x-import>
<x-import component-from-global-scope="Jiffi.Progress" label="Storage used" value="{{g92}}" tone="warning" show-value="{{yes}}" value-label="92 of 100 GB"></x-import>
<x-import component-from-global-scope="Jiffi.Progress" label="Payments retried" value="{{r2}}" max="{{r9}}" tone="danger" show-value="{{yes}}" value-label="2 of 9 succeeded"></x-import>
<x-import component-from-global-scope="Jiffi.Progress" label="Contacts imported" value="{{c45}}" tone="info" show-value="{{yes}}"></x-import>
```

## Scripted checks

- Screen readers hear the value: the bar passes value, max and the words through
- An unknown length is indeterminate and reads no made-up value; a missing value says so
- Every tone's fill holds 3:1 against the track, in both themes
- Under reduced motion the sweep slows right down instead of stopping
- Forced colours keep the fill, the track's edge and the target marker
