# EditableCell

Changes a value in place in a DataTable: Enter saves, Escape cancels and puts the value back.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string \| number \| null` |  | The saved value. Missing shows empty. |
| `label` | `string` |  | Names the field with its record: "Hours for [Priya Nair]". In a DataTable it is the column's label and the row's name. |
| `format` | `NumberStyle` |  | A number style: the value reads through the formatter, sits at the end, and typing opens a number keyboard. |
| `empty` | `string` | `"Not set"` | What a missing value says. |
| `align` | `"start" \| "end"` |  | Numbers sit at the end and text at the start, by default. |
| `validate` | `(value: string) => string \| null \| undefined` |  | Checks what was typed, on Enter or on leaving the cell: return what is wrong and how to fix it. |
| `onSave` | `(value: string) => void \| string \| null \| undefined \| Promise<void \| string \| null \| undefined>` |  | Saves what was typed. A message, returned or resolved, or a rejected promise, keeps the cell open with what was typed. |
| `state` | `"editing" \| "saving" \| "failed"` |  | Design mode: shows a state in place, for a board, taking no focus. |
| `draft` | `string` |  | With state: what was typed. |
| `error` | `string` |  | With state "failed": the message. |
| `disabled` | `boolean` | `false` | Shows the value as plain text, with nothing to edit. |

## Behaviour

- At rest the cell is a button named "Edit [label], [value]". Enter, Space, F2 or a press starts an edit, with the value selected. Typing a character starts an edit with that character, as a spreadsheet does.
- Enter saves and puts focus back on the cell. Escape cancels, puts the value back and puts focus back on the cell. Leaving the cell with Tab or a press saves too.
- The edit is the top layer: its Escape is taken before a dialog or sheet round the table hears it, so the next Escape closes that.
- A wrong value, or a save that failed, keeps the cell open with what was typed and says why under it, in Field's wording: what is wrong and how to fix it. The message is tied to the field and read out politely.
- While saving, the cell shows what was typed with a spinner, stays focusable and says it is busy; Saved is read out when it lands.
- In a DataTable, selecting a row never opens or edits it, and the first column still names the record.
- A number may be typed the way the market writes it, with grouping, a currency symbol or a unit ("$1,200", "7.5 h"). The value saved is the plain number; an unchanged number is not saved again.

## Layout

- The value lines up with the column's other cells; hovering shows the hover wash and a control edge. The cell is 32px tall, 40px on a touch screen, and keeps its width between rest and editing.
- The field is the small TextInput, with 16px text on a touch screen. A message wraps under it, up to 256px wide.
- On a phone, where the table becomes a list, the value shows as text in the meta line; editing belongs to the record's own view.

## States

- At rest, editing, saving, saved (a check for a moment), and failed (the field with its message). Edit mode shows by the field's edge; a message by its icon and its words, never colour alone.

## Copy

- Messages say what is wrong and how to fix it: "Enter hours from 0 to 60". A failed save names the system: "[Payroll system] has locked this week. Ask [Ana Silva] to reopen it."
- A number that is not a number gets the formatter's own example: "Enter hours as a number, such as 7.5".

## Rules

- For a value people change often, in place. Anything that needs more than one field, or a reason, is a Sheet.
- Selecting a row still never opens or edits it, and the first column still names the record: the naming column is never editable, because it holds the row's link or button.
- Never throw away what was typed: a failed save leaves the cell open with the typed value.

## Open

- The grid pattern, one tab stop for the whole table with arrows between cells, is not built: each editable cell is its own tab stop, as the table pattern expects of a control in a cell.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.DataTable" caption="Hours this week" columns="{{hourColumns}}" rows="{{people}}" selectable="{{yes}}" on-cell-save="{{saveHours}}"></x-import>
```

## Scripted checks

- Enter starts an edit with the value selected, Enter saves, and focus comes back to the cell
- Escape cancels: the value comes back and focus returns to the cell
- Escape is the edit's own: a dialog or sheet listening on the document never hears it
- A value that is not a number stays on the cell in Field's wording, keeping what was typed
- A value out of range gets the column's own message
- A failed save keeps the cell open with the typed value, and names the system
- Typing on the cell starts an edit with what was typed
- Leaving the cell with Tab saves it
- A number typed with its unit saves as the number
- An unchanged number is not saved again, however it is typed
- Selecting a row never edits it
- Shown for a design, the states draw in place and take no focus
- On a touch screen the cell is 40px tall and a tap starts an edit
- Forced colours keep the field's edge and the message's icon
- A failed cell's message and edge are the danger role, in both themes
