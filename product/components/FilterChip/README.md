# FilterChip

A filter over what is already on screen, pressed on and off.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `selected` | `boolean` |  | Whether the filter is on, when the parent holds it. Filters live in the URL. |
| `defaultSelected` | `boolean` | `false` | Whether the filter starts on, when the chip holds it. |
| `onChange` | `(selected: boolean) => void` |  | Called with the new state on every press. |
| `count` | `number` |  | How many items match if the chip is applied. Missing means unknown, and shows nothing. |
| `attention` | `boolean` | `false` | The count is waiting on the reader: it takes the highlight and is read as 12 need you. |
| `noun` | `[string, string]` |  | What the count counts, one and many: ["job", "jobs"] reads Needs you, 2 jobs. |
| `icon` | `IconName` |  | An icon before the label. The check takes its place while the chip is on. |
| `disabled` | `boolean` | `false` | Faded and unpressable. Say why nearby. |
| `children` | `ReactNode` |  | The label: what the filter keeps, in a word or two. |

## Behaviour

- A toggle button: screen readers hear its label, its count and whether it is pressed. Enter and Space toggle it.
- A count is read in words, once: 4 items, or with attention 12 need you (1 needs you), or with a noun 2 jobs. A label that already says needs you is never followed by need you again.

## States

- Pressed takes selected-strong, a selected-line edge and a check. An attention count takes the highlight.
- A count of zero shows 0 and never takes the highlight. A missing count shows nothing, never 0.
- In forced colours a pressed chip is outlined in Highlight, doubled when it also has focus.

## Rules

- One row, above the list or table it filters, in the Toolbar.
- The count is how many items match if the chip is applied. Only needs-you counts get attention.
- 32px tall, 40px on touch, 8px apart.

## Review

- The starter's controls lost their state in forced colours (round 2, section 2.9): a pressed chip is checked there, and one at rest draws no outline.
- A "Needs you" chip was read "Needs you, 2 need you" (a second brand's round 2): a noun says the count once, and a label that says needs you is never followed by it again.

## Accepted

- Chips are 40px on touch rather than 44px (section 2.5). At 44px they crowd a phone toolbar for no gain in accuracy.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n12}}" attention="{{yes}}">Needs approval</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n4}}" default-selected="{{yes}}">Draft</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n1284}}">Paid</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" icon="User" count="{{n1}}" attention="{{yes}}">Assigned to me</x-import>
```

## Scripted checks

- A toggle button that says whether it is on
- Enter and Space toggle it, and a check marks it on
- Counts are read in words, and an attention count as need you
- A noun says the count once, and a label that says needs you is not followed by it again
- Pressed takes selected-strong, and an attention count the highlight, in both themes
- A missing count shows nothing, never zero
- A disabled chip cannot be pressed, by pointer or key
- Chips are 32px tall
- Chips are 40px tall on touch
- Focus shows the system's outline in the focus colour, in both themes
- In forced colours a pressed chip is outlined, and one at rest is not
- onChange hears the new state
