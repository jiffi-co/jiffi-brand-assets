# NumberInput

A quantity or an amount, with step buttons.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number \| null` |  | The number, when the page holds it. null is empty. |
| `defaultValue` | `number \| null` | `null` | The number to start with, when the NumberInput holds it. |
| `onChange` | `(value: number \| null) => void` |  | Called on a step, an arrow key, or when a typed value is checked on leaving the field. |
| `min` | `number` |  | The lowest it takes. Its step button turns off there. |
| `max` | `number` |  | The highest it takes. Its step button turns off there. |
| `step` | `number` | `1` | How far a step button or an arrow key moves the value. |
| `integer` | `boolean` | `false` | Whole numbers only, for a count: a typed decimal is refused and the Field says Enter a whole number. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text and 44px step buttons there. |
| `prefix` | `ReactNode` |  | Text before the value, such as $. Read with the field. |
| `suffix` | `ReactNode` |  | Text after the value, such as kg or %. Read with the field. |
| `stepLabel` | `string` |  | What the step buttons change, for their names: quantity gives Increase quantity. The Field's label by default. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled, readOnly` | `boolean` | `false` | Disabled fades everything. Read-only is a dashed edge and a lock, with no step buttons. |
| `inputMode` | `string` |  | numeric for whole numbers and decimal for amounts by default; text only when the range goes below zero, because phone keypads have no minus sign. |
| `name, readOnly, disabled and the rest` | `native` |  | Every native input prop it does not set itself passes through to the input. |

## Behaviour

- A spin button: a screen reader hears the label, spin button, and the value, with the prefix and suffix read with the field.
- Up and Down step the value, within min and max.
- The step buttons are named by what they change (Increase quantity). They sit out of the tab order, because Up and Down do the same from the field, and a press keeps the caret in the field and says the new value politely.
- Decrease sits at the start and Increase at the end, on every screen, so it reads minus, value, plus, in the source as on screen. On touch the two 44px targets sit apart with the value between them. The step buttons and the field reach over the group's 1px edge, so each is the control's full height (40px at sm on touch), with the edge still drawn.
- A typed value is checked when the person leaves the field or presses Enter, never while they type. Not a number, or out of range, stays as typed, turns the field invalid, and the Field around it says what to enter (Enter a number from 1 to 99, or Enter a whole number from 1 to 99 for a count).
- Numbers show through the system's formatter, and what people type is read with the market's separators, so 1,250.5 and 1250.5 are the same.

## States

- The input's edge: a 2px focus edge, a danger edge that stays danger when focused, dashed with a lock when read-only. A step button turns off at its limit.

## Copy

- The hint gives the range (From 1 to 99) so the check never surprises anyone.

## Rules

- Put it in a Field: the Field names it, names its step buttons and shows its message.
- A count of things (items, seats, guests) is integer: 1.5 meals is refused, not rounded.
- For a range of values, use two NumberInputs or a slider; for a year or a code that only looks like a number, use a TextInput.

## Open

- To build, not yet proven: no review round has checked it. Page Up, Page Down, Home and End are left to the text field rather than stepping.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Quantity" hint="From 1 to 99.">
<x-import component-from-global-scope="Jiffi.NumberInput" integer="{{yes}}" min="{{one}}" max="{{ninetyNine}}" default-value="{{three}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Amount">
<x-import component-from-global-scope="Jiffi.NumberInput" prefix="$" min="{{zero}}" step="{{cent}}" default-value="{{amount}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Discount">
<x-import component-from-global-scope="Jiffi.NumberInput" suffix="%" min="{{zero}}" max="{{hundred}}" step="{{five}}" default-value="{{ten}}"></x-import>
</x-import>
</div>
```

## Scripted checks

- The field holds its largest value without clipping, however narrow its row (round 5)
- A whole-number count refuses a typed decimal and says so
- It reads minus, value, plus, on a desktop and on touch, in the source as on screen
- It reads as a spin button with its value and range, and its label focuses it
- Up and Down step the value, within its range
- The step buttons are named by what they change, keep the caret in the field, and say the new value
- A typed value is checked when the person leaves the field, never while they type
- The prefix and suffix are read with the field, and phones get the right keypad
- At a limit, that step button is off; read-only has no step buttons
- Focus is a 2px edge, and invalid stays danger when focused, in both themes
- Touch: 40, 44 and 48px tall with 16px text, and step buttons at least 44px wide
- Touch: the step buttons and the field are the control's full height at sm, md and lg, and the group keeps its edge
