# MultiSelect

Several options, shown as removable tokens: assignees, categories, people to invite.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` | `Array<string \| { value: string; label: string; description?: string; icon?: IconName; color?: 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| "grey"; disabled?: boolean }>` |  | The options. A colour gives the token its category's dot, as a Tag does. |
| `value` | `string[]` |  | The chosen options, when the page holds them, in the order they were chosen. |
| `defaultValue` | `string[]` |  | The options chosen to start with, when the MultiSelect holds them. |
| `onChange` | `(values: string[]) => void` |  | Called with every chosen value after each add or removal. |
| `onInputChange` | `(text: string) => void` |  | Called as the person types, to fetch options. Pair it with filter={false} when the options come back already filtered. |
| `filter` | `boolean` | `true` | Filters the options to what is typed, ignoring case and accents. |
| `loading` | `boolean` | `false` | Options are being fetched: the list says Searching. |
| `placeholder` | `string` |  | Says what to type, shown while nothing is chosen: Type a name. Never Select... |
| `emptyText` | `string` |  | What the list says when nothing matches. |
| `query` | `string` |  | The text typed to start with. On a board, with open, it shows the list filtered to it. |
| `open` | `boolean` | `false` | Design mode: draws the list open in place, for a board. Never in a product. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px at least; 40, 44 or 48px on a touch screen. It grows with its tokens. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled` | `boolean` | `false` | Faded and closed, and the tokens lose their remove buttons. Say why in the Field's hint. |
| `required` | `boolean` | `false` | At least one must be chosen. Inside a Field, the Field's required sets it. |
| `name` | `string` |  | The form field's name: one hidden input per chosen value, for a native form post. |
| `id` | `string` |  | The input's id. Inside a Field, the Field gives one. |
| `ariaLabel` | `string` |  | The name of a MultiSelect outside a Field (aria-label in a product). |
| `ariaLabelledby` | `string` |  | Or the id of visible text that names it (aria-labelledby in a product). |

## Behaviour

- Everything a Combobox does: typing filters with the first match in hand, Up and Down move, Escape closes and keeps focus on the input, and the list opens in a portal, named like its field.
- Enter adds the option in hand, or takes it away if it is already chosen. The list stays open, the typed text clears, and the whole list shows again, so the next one is a few keys away. A press on an option does the same.
- Backspace in the empty input removes the last token. A press on the field opens the list; a press on the Field's label only focuses it. The chevron is named after its field (Show options for Assignees), so lists on one page never share a name.
- Each token is a Tag with a remove button named Remove [value]. Removing one moves focus to the next token's button, or to the input after the last.
- The listbox says several can be chosen, and each option says whether it is chosen. A box at the start of each option is ticked when it is.
- A screen reader hears what is chosen with the input (2 chosen: [Amira Haddad], [Harriet Lee]), and hears each add or removal as it happens, with the new count.

## Layout

- The box grows with its tokens, wrapping onto new lines; the chevron stays centred at the end. Tokens keep the order they were chosen in.

## States

- Empty with a placeholder, with tokens, open, the option in hand, nothing matched, searching, invalid and disabled.

## Copy

- The placeholder says what to type: Type a name. It shows only while nothing is chosen.

## Rules

- One choice: a Combobox. A handful of options that all fit on screen: checkboxes.
- Each token's remove button is a 24px target, and 40px on touch, with 8px between targets there.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Assignees" hint="Everyone here gets a reminder.">
<x-import component-from-global-scope="Jiffi.MultiSelect" default-value="{{assigned}}" name="assignees" options="{{people}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Categories">
<x-import component-from-global-scope="Jiffi.MultiSelect" default-value="{{picked}}" options="{{categories}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Invite">
<x-import component-from-global-scope="Jiffi.MultiSelect" placeholder="Type a name" options="{{people}}"></x-import>
</x-import>
</div>
```

## Scripted checks

- Touch: the list button is a 40px square at least at sm, md and lg, inside the box's edge with no clear border taking its tint
- Each list button is named after its field, so two MultiSelects on a page never share a name
- Typing filters, Enter adds the option in hand, the list stays open, and the text clears for the next one
- Backspace in the empty input removes the last token, and says so
- Each token's remove button is named for it with a 24px target; removing one moves focus to the next, then the input
- What is chosen is read with the input, and a form post carries every value
- Escape closes the list at once and keeps focus on the input; a second Escape reaches the page
- A press on an option adds it and keeps the list open; a disabled option says so and does nothing
- Touch: remove buttons are 40px targets with 8px between them, and the field is 44px at least
- Invalid is a danger edge; disabled tokens have no remove buttons
- Drawn open for a design, it is a still picture: no focus guards, no extra tab stops, chosen options ticked
- Forced colours keep the option in hand outlined, and a chosen option's box filled
