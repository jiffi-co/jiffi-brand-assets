# AvatarGroup

Overlapping avatars for the people on a record, with "+N" past max.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `people` | `{ name: string; src?: string; status?: AvatarStatus }[]` |  | The people on the record, in order. |
| `max` | `number` | `4` | How many avatars show before "+N". |
| `size` | `24 \| 28 \| 32 \| 40` | `32` | Every avatar's size, and the count's. |

## Behaviour

- A group named by its count in words ("6 people"). Each avatar is named by its person.
- "+N" names the hidden people to screen readers ("2 more: [Eve Marsh] and [Finn Hale]"), and shows them in a tooltip on hover, on keyboard focus and on a long press.

## States

- Under max: no count. Past max: max avatars, then +N. Every size.

## Rules

- For the people on one record. A list of people with their details is a List.
- The avatars part with a ring in the surface colour, so put the group on a surface.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.AvatarGroup" people="{{six}}"></x-import>
```

## Scripted checks

- The group is counted in words, and +N names the hidden people to screen readers
- +N shows the hidden names on keyboard focus and on hover, and Escape hides them
- Under max there is no count, and the count matches its avatars' size
