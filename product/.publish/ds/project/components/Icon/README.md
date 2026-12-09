# Icon

One icon set, by name, drawn in currentColor at the set's stroke.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `IconName` |  | A name from the system's icon vocabulary (ICON_NAMES). |
| `size` | `12 \| 14 \| 16 \| 18 \| 20 \| 24` | `16` | 12 in badges, 14 in chips and meta lines, 16 in buttons, inputs, menus and tables, 18 on the rail, 20 to 24 in empty states. |
| `strokeWidth` | `number` | `2` | The set's stroke. Change it only for a whole family of icons at once. |
| `label` | `string` |  | Its accessible name. Without one the icon is decoration and screen readers skip it. |

## Behaviour

- Hidden from screen readers unless it has a label.

## Rules

- One set only: never emoji, never a second library. Add a name to the vocabulary before using it.
- A lone icon needs a label and a tooltip, which IconButton supplies.
- Colour comes from the text beside it; status icons take the status text colour.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Icon" name="Bell" size="{{s12}}"></x-import>
<x-import component-from-global-scope="Jiffi.Icon" name="Bell" size="{{s16}}"></x-import>
<x-import component-from-global-scope="Jiffi.Icon" name="Bell" size="{{s20}}"></x-import>
<x-import component-from-global-scope="Jiffi.Icon" name="Bell" size="{{s24}}" label="Notifications"></x-import>
```

## Scripted checks

- An icon without a label is hidden; one with a label is an image with that name
