# Select

One option from a short list, up to about 15.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` | `Array<string \| { value: string; label: string; description?: string; icon?: IconName; disabled?: boolean }>` |  | Up to about 15. A description sits under its label in the list only. |
| `value` | `string` |  | The chosen option, when the page holds it. |
| `defaultValue` | `string` |  | The option chosen to start with, when the Select holds it. |
| `onChange` | `(value: string) => void` |  | Called with the chosen option's value. |
| `placeholder` | `string` |  | Says what to choose (Choose a [category]), never Select... |
| `open` | `boolean` | `false` | Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled` | `boolean` | `false` | Faded and closed. Say why in the Field's hint. |
| `required` | `boolean` | `false` | Must be chosen before the form saves. Inside a Field, the Field's required sets it. |
| `name` | `string` |  | The form field's name, for a native form post. |
| `id` | `string` |  | The trigger's id. Inside a Field, the Field gives one. |
| `aria-label` | `string` |  | The name of a Select outside a Field. A canvas board writes aria-label, which arrives as ariaLabel; both work. |
| `aria-labelledby` | `string` |  | Or the id of visible text that names it, outside a Field (ariaLabelledby on a canvas). |

## Behaviour

- A select-only combobox: the field reads its name, then its current value.
- Enter, Space, Up or Down open it. Up, Down, Home, End and typing a letter move through the options, and the active option scrolls into view. Enter or Space chooses, and focus returns to the trigger.
- Typing a letter on the closed trigger moves the choice, as a native select does.
- Escape closes without choosing. The list is named like the field, opens in a portal above everything, and flips up when there is no room below.
- It closes at once, with no fade, and focus is back on the trigger before the next key, so an Escape meant for a dialog behind it is never swallowed.
- Drawn open for a design (open), it is a still picture: no live layer, no focus guards, no extra tab stops, and Escape left to the page.
- Clicking a Field's label focuses it without opening it.

## States

- Closed, open, the option in hand (a 1px edge in line-control, with a 2px ring from the keyboard), chosen (a check), invalid and disabled.
- The trigger has the input's edge: a 2px focus edge in place of the outline, and a danger edge that stays danger when focused.

## Copy

- The placeholder says what to choose: Choose a [category]. Never Select...

## Rules

- Fewer than five options people should compare: a RadioGroup. Past about 15, a Combobox.
- Outside a Field, give it aria-label or aria-labelledby.
- Options are 36px tall, 44px on touch.

## Review

- Its card clipped the list (round 1).
- The active option did not scroll into view, and a Select outside a Field had no name (round 2).
- The option in hand was marked by a 1.14:1 tint. It now has a visible edge and a 2px ring (round 3).

## Accepted

- Tab inside the open list stays in the list, as Radix keeps it; Escape or a choice closes it. A Tab handler that fought Radix would break on its next release (07-starter.md, section 5).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Category">
<x-import component-from-global-scope="Jiffi.Select" placeholder="Choose a [category]" options="{{categories}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Payment terms" hint="From the invoice date.">
<x-import component-from-global-scope="Jiffi.Select" default-value="14 days" options="{{terms}}"></x-import>
</x-import>
</div>
```

## Scripted checks

- Enter opens it, Down moves, Enter chooses, and focus returns to the trigger
- A typed letter, Home and End move through the options
- Escape closes it without choosing, and focus returns
- Escape closes the list at once: focus is back on the trigger before the next key, which nothing swallows
- Choosing with the pointer closes at once, gives focus back, and the click goes nowhere else
- Drawn open for a design, it is a still picture: no focus guards, no extra tab stops, Escape left alone
- It and its list are named like the field; a Select outside a Field has its name
- The list opens in a portal, so the card around it never clips it
- The active option scrolls into view
- The option in hand has a 1px edge at 3:1, and a 2px ring from the keyboard, in both themes
- With a pointer the option in hand shows its edge, and the ring returns with the first key
- The trigger's focus is a 2px edge, and invalid stays danger when focused
- Touch: 40, 44 and 48px triggers with 16px text, and 44px options
- Drawn open for a design, the list shows in place and takes no focus
- Forced colours keep the trigger's focus and the option in hand visible
