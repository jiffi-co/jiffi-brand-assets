# Combobox

One option from a long or searchable list, including options fetched as the person types.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` | `Array<string \| { value: string; label: string; description?: string; icon?: IconName; disabled?: boolean }>` |  | The options. Past about 15, a Combobox replaces a Select. A description sits under its label in the list only. |
| `value` | `string` |  | The chosen option, when the page holds it. |
| `defaultValue` | `string` |  | The option chosen to start with, when the Combobox holds it. |
| `onChange` | `(value: string) => void` |  | Called with the chosen option's value, or an empty string when the field is cleared. |
| `onInputChange` | `(text: string) => void` |  | Called as the person types, to fetch options. Pair it with filter={false} when the options come back already filtered. |
| `filter` | `boolean` | `true` | Filters the options to what is typed, ignoring case and accents. Off when the product filters them itself. |
| `loading` | `boolean` | `false` | Options are being fetched: the list says Searching. |
| `placeholder` | `string` |  | Says what to type: Type a [supplier] name. Never Select... |
| `emptyText` | `string` |  | What the list says when nothing matches. By default it repeats what was typed and suggests fewer letters. |
| `query` | `string` |  | The text typed to start with. On a board, with open, it shows the list filtered to it. |
| `open` | `boolean` | `false` | Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. |
| `icon` | `IconName` |  | An icon at the start of the field, such as Search or User. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled` | `boolean` | `false` | Faded and closed. Say why in the Field's hint. |
| `required` | `boolean` | `false` | Must be chosen before the form saves. Inside a Field, the Field's required sets it. |
| `name` | `string` |  | The form field's name: a hidden input carries the chosen value, for a native form post. |
| `id` | `string` |  | The input's id. Inside a Field, the Field gives one. |
| `ariaLabel` | `string` |  | The name of a Combobox outside a Field. A board writes aria-label, which arrives as ariaLabel; both work. |
| `ariaLabelledby` | `string` |  | Or the id of visible text that names it, outside a Field (aria-labelledby in a product). |

## Behaviour

- An editable combobox with a list (the APG pattern). Focus stays on the input throughout; the input points at the option in hand, so a screen reader follows it.
- Typing filters the options, ignoring case and accents, and opens the list with the first match in hand, so Enter takes it. Up and Down move through the options and stop at the ends; the option in hand scrolls into view.
- Down or Up opens the list at the chosen option. Alt and Down opens it without moving; Alt and Up closes it. A press on the field or its chevron opens it too; a press on the Field's label only focuses it, as it does a Select. The chevron is named after its field (Show options for Supplier), so lists on one page never share a name. Home and End move the caret, as in any text field.
- Enter chooses the option in hand and closes the list. Escape closes it without choosing and keeps what was typed; a second Escape is left to the page, so a dialog behind it can close. With the list closed, Enter settles the field first (as leaving it does) and lets the form send.
- It closes at once, with no fade, so no layer is left behind to swallow the next Escape.
- Leaving the field chooses an option whose name was typed in full. Anything else typed stays as typed, and the field stops claiming a choice its text no longer shows; the form's own check then asks for one. Clearing the text clears the choice.
- When nothing matches, the list says so, repeats what was typed, and keeps it in the field. A screen reader hears the count of matches once typing settles, never on every key.
- Fetching as the person types: onInputChange hears each change, loading shows Searching in the list, and filter={false} shows the options as the product returns them.
- The list is named like the field, opens in a portal above everything, and flips up when there is no room below. Drawn open for a design (open), it is a still picture: no live layer, no focus guards, no extra tab stops.

## States

- Closed, open, the option in hand (the hover tint and a 1px line-control edge, a 2px focus ring while keys drive), chosen (a check), nothing matched, searching, invalid and disabled.
- The field has the input's edge: a 2px focus edge in place of the outline, and a danger edge that stays danger when focused.

## Copy

- The placeholder says what to type: Type a [supplier] name. Never Select...
- Nothing matched: No matches for ‘[harb]’. Try fewer letters.

## Rules

- Up to about 15 options people can scan: a Select. Fewer than five to compare: a RadioGroup. Several to choose: a MultiSelect.
- Outside a Field, give it aria-label or aria-labelledby.
- Options are 36px tall, 44px on touch. Keep the list in the order people learnt; filtering never reorders it.

## Accepted

- Leaving the field with text that names no option keeps the text and clears the choice, rather than putting the old choice back. Nothing typed is thrown away, and the field never shows one thing while holding another (05-components.md, Combobox: keep what was typed).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Supplier" hint="20 suppliers. Type part of a name.">
<x-import component-from-global-scope="Jiffi.Combobox" placeholder="Type a [supplier] name" options="{{suppliers}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Category">
<x-import component-from-global-scope="Jiffi.Combobox" default-value="Travel" name="category" options="{{categories}}"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Assign to">
<x-import component-from-global-scope="Jiffi.Combobox" icon="User" placeholder="Type a name" options="{{people}}"></x-import>
</x-import>
</div>
```

## Scripted checks

- Touch: the list button is the control's full height, 40, 44 and 48px at sm, md and lg, and the box keeps its edge
- Each list button is named after its field, so two Comboboxes on a page never share a name
- Options the product fetches as the person types are shown as they come, and the input never points at one that has gone
- A press on the Field's label focuses the input without opening the list; a press on the input opens it
- Typing filters with the first match in hand, Down moves, Enter chooses, and focus stays on the input
- Escape closes the list at once without choosing and keeps what was typed; a second Escape reaches the page
- When nothing matches, the list says so, keeps what was typed, and a screen reader hears it once typing settles
- Leaving the field chooses a name typed in full; other text stays, and the choice is cleared
- It and its list are named like the field; a Combobox outside a Field has its name
- The list opens in a portal, so the card around it never clips it
- The option in hand scrolls into view
- Choosing with the pointer closes the list at once and leaves focus on the input
- The option in hand has a 1px edge at 3:1, and a 2px ring while keys drive, in both themes
- The field's focus is a 2px edge, and invalid stays danger when focused
- Touch: 40, 44 and 48px fields with 16px text, and 44px options
- Drawn open for a design, it is a still picture: no focus guards, no extra tab stops, Escape left alone
- Forced colours keep the field's focus and the option in hand visible
