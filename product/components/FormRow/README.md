# FormRow

Short fields that belong together, side by side, dropping to one column before any is narrower than 180px.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `columns` | `2 \| 3` | `2` | How many fields sit side by side. |
| `children` | `ReactNode` |  | The fields, in reading order. |

## Layout

- Side by side while every field has 180px of its own: 376px of row for two, 572px for three. Below that, one column, never two of three. It measures its own width, not the window's.

## Rules

- Only for short fields that belong together, such as suburb, state and postcode, or first and last name.
- Everything else stacks, one field to a line.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.FormRow" columns="{{c3}}"><div class="flex min-w-0 flex-col" data-field="three-suburb"><x-import component-from-global-scope="Jiffi.Field" label="Suburb">
<x-import component-from-global-scope="Jiffi.TextInput" id="three-suburb" name="three-suburb" autocomplete="off"></x-import>
</x-import></div><div class="flex min-w-0 flex-col" data-field="three-state"><x-import component-from-global-scope="Jiffi.Field" label="State">
<x-import component-from-global-scope="Jiffi.TextInput" id="three-state" name="three-state" autocomplete="off"></x-import>
</x-import></div><div class="flex min-w-0 flex-col" data-field="three-postcode"><x-import component-from-global-scope="Jiffi.Field" label="Postcode">
<x-import component-from-global-scope="Jiffi.TextInput" id="three-postcode" name="three-postcode" autocomplete="off"></x-import>
</x-import></div></x-import>
```

## Scripted checks

- Three fields sit side by side while each has 180px
- In a narrow pane they drop to one column, never two of three
- The switch happens at the row's own width: 572px for three
