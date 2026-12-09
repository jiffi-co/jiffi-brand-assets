# Tag

A category someone assigned: an outlined label with the category's colour dot, so it never reads as a status.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `color` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| "grey"` | `"grey"` | The category's chart series slot, so it looks the same in a table and in a chart. Grey for unknown or unset. |
| `dot` | `boolean` | `true` | False for a token with no category colour, such as a person or a team. |
| `onRemove` | `() => void` |  | Adds a remove button named "Remove [tag]", with a 24px hit area, 40px on a touch screen. |
| `removeLabel` | `string` |  | The remove button's name, when the tag's words are not plain text. "Remove [tag]" by default. |
| `children` | `ReactNode` |  | The category's name. |

## Behaviour

- The remove button is a real button, reached with Tab and pressed with Enter or Space. Moving focus after a removal belongs to the list that holds the tags.
- A name cut short shows in full on hover, on keyboard focus and on a long press.

## Layout

- 24px tall. On a touch screen the remove button's hit area grows to 40px without changing the tag's size.

## States

- Six series colours and grey. Removable. A name cut short. Forced colours keep the dot's series colour, as a chart's marks do.

## Rules

- A category keeps its colour everywhere in the product, the same slot as its chart series.
- Status is a Badge, never a Tag. A tag is outlined on the surface; a badge is tinted in its tone.
- Never fill a tag with a tag-N tint: that is how the round 1 lookalike came back.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Tag" color="{{c1}}">[Wholesale]</x-import>
<x-import component-from-global-scope="Jiffi.Tag" color="{{c2}}">[Retail]</x-import>
<x-import component-from-global-scope="Jiffi.Tag" color="{{c3}}">[Online]</x-import>
<x-import component-from-global-scope="Jiffi.Tag" color="{{c4}}">[Events]</x-import>
<x-import component-from-global-scope="Jiffi.Tag" color="{{c5}}">[Corporate]</x-import>
<x-import component-from-global-scope="Jiffi.Tag" color="{{c6}}">[Trade]</x-import>
<x-import component-from-global-scope="Jiffi.Tag">Unassigned</x-import>
```

## Scripted checks

- A tag is outlined on the surface, never tinted, and its dot is its series colour, in both themes
- The remove button is named Remove [tag], has a 24px hit area, and Enter presses it
- On a touch screen the remove button grows to 40px and the tag stays 24px
- A name cut short shows in full on keyboard focus
- Forced colours keep each dot's series colour
