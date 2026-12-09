# DataTable

Records in rows and columns, declared by column type, so a design and the product share one definition.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `columns` | `DataTableColumn[]` |  | Each { key, label, type, sortable, align, width, wrap, maxWidth, empty, items, render, phone, format, goodWhen, max, editable, validate }. See Column types. |
| `rows` | `Array<Record<string, unknown>>` |  | Plain data, as an API returns it. A value of the wrong shape reads as missing; it never breaks the table. |
| `caption` | `string` |  | Names the table for screen readers: what the rows are. Also the name of its scroll region. |
| `noun` | `{ one: string; other: string }` |  | What one row is and what several are ({ one: "issue", other: "issues" }), for the count a toolbar with no filters shows. Rows otherwise. |
| `rowKey` | `string` | `"id"` | The field that keys each row. |
| `labelKey` | `string` |  | The column that names a row, the first by default. It holds the row's link or button, and titles the row on a phone. |
| `selectable` | `boolean` | `false` | A checkbox on every row and in the head. Shift selects a run. Selecting a row never opens it. |
| `selectedKeys` | `string[]` |  | The selection, when the page keeps it. Rows that leave the screen leave it. |
| `defaultSelected` | `string[]` |  | The first selection, when the table keeps it. |
| `onSelectionChange` | `(keys: string[]) => void` |  | Called with the keys of the selected rows on screen. |
| `sort` | `{ key: string; direction: "ascending" \| "descending" } \| null` |  | Sorted by the server: pass the sort, and change it in onSortChange. |
| `defaultSort` | `{ key: string; direction: "ascending" \| "descending" }` |  | Sorted here, starting from this. |
| `onSortChange` | `(sort: { key: string; direction: "ascending" \| "descending" }) => void` |  | Called when a head is pressed. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | 48px rows, or 40px. One density per table, never tighter than compact. |
| `maxHeight` | `number \| string` |  | The rows scroll under a head that sticks. px, or any CSS length. |
| `footer` | `ReactNode` |  | Under the rows, on the subtle surface: put Pagination here. |
| `totals` | `Record<string, unknown>` |  | A totals row under the rows, in their columns: plain data, like a row, with the naming column saying what it totals (Total, 6 invoices). It stays last whatever the sort, is never selected, and a cell it leaves out stays blank. On a phone it closes the list, each figure named. |
| `toolbar` | `{ label: string; bulkActions?: Array<{ label: string; icon?: IconName; variant?: "secondary" \| "primary" \| "danger"; disabled?: boolean; onSelect?: (keys: string[]) => void }>; children?: ReactNode; summary?: ReactNode; sticky?: boolean }` |  | A Toolbar above the table. Selecting rows hands it the count, and its bulk actions get the keys of the selected rows on screen. With no filters (children) it shows how many rows there are, in the table's noun, until rows are selected; summary replaces that, for a table showing one page of many. |
| `loading` | `boolean` | `false` | The head stays; the rows wait as skeletons, and the table says it is loading. |
| `loadingRows` | `number` | `5` | How many skeleton rows stand in. |
| `error` | `ReactNode \| { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }` |  | Replaces the rows when they could not load, keeping the head. Name the system that failed. |
| `onRetry` | `() => void` |  | Adds Try again to the error. |
| `empty` | `ReactNode \| { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }` |  | Replaces the rows when there are none, keeping the head and the toolbar. "No [caption] yet." by default. |
| `onRowClick` | `(row: Record<string, unknown>) => void` |  | Opens a row: the naming cell becomes the row's button, and a press anywhere else on the row opens it too. |
| `rowHref` | `(row: Record<string, unknown>) => string \| undefined` |  | Opens a row: the naming cell becomes the row's link. |
| `onCellSave` | `(row: Record<string, unknown>, key: string, value: string) => void \| string \| null \| undefined \| Promise<void \| string \| null \| undefined>` |  | Saves an editable cell (EditableCell). Return or resolve a message when the save failed. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The level of an empty or error state's title. |

## Column types

| Type | Value | Reads as |
| --- | --- | --- |
| text | A string | The body style. The default |
| strong | A string | The label style, in text-strong |
| stack | { title, sub } or a string | A title over a sub-line in meta |
| person | A name, or { name, src } | A 28px Avatar beside the name |
| badge | { label, tone } or a string | A Badge. On a phone, on the badge line |
| tags | Strings, or { label, color } | Tags, wrapping |
| number, currency, compact, compact-currency, percent, points, hours | A number | Right-aligned, through the formatter, in tabular figures. Exact in a table: prefer number and currency to the compact styles |
| delta | A signed number | A Delta, in format (percent by default), right-aligned |
| progress | A number, out of max (100 by default) | A small Progress with its figure in words |
| actions | Nothing: items, on the column | The row's menu, named "More actions for [record]", sticking to the right edge while a wide table scrolls |

## Behaviour

- With onRowClick or rowHref, the naming cell holds the row's button or link, so every row is reachable from the keyboard and opens with Enter. A press anywhere else on the row opens it too.
- Selecting a row never opens it: presses on a checkbox, its cell, a menu, a link or an editable cell are their own. Space toggles a row's checkbox. Shift with a press or with Space selects the run from the last row pressed.
- Selecting rows hands the count to the Toolbar, which swaps its filters for the bulk actions. Only rows on screen can be selected; rows that leave the screen leave the selection.
- A sortable head is a button. Enter or Space sorts by it, ascending first; aria-sort on that head says which way, and the change is read out ("Sorted by amount, descending").
- A table wider or taller than its box becomes a region named by the caption that takes focus, so the arrow keys scroll it. The head sticks while the rows scroll under it, and scrolling to a focused row keeps it clear of the head.
- The row's menu is a Menu named "More actions for [record]": it opens in a portal, never clipped by the table, closes at once, and gives focus back to its button.

## Layout

- Under 640px of its own width it shows the same rows as a list (ListRow): the naming column is the title, the others make a meta line, badges sit on a line of their own, the checkbox leads and the row's menu stays on the right. A column's phone sends it to meta (the default), labelled (the meta line with the column's name in front, so two figures can share it), badge, action (the row's one primary action, beside its menu) or hidden. A stack column keeps its second line there too: the naming column's leads the meta line, and another stack reads title · second line. Sorting moves to the page's own controls.
- The head is on surface-subtle in short uppercase labels, with hairlines between rows and no zebra stripes. Rows are 48px, or 40px compact; on a touch screen too.
- Cells sit 16px in from the table's edges, and 24px inside a card, lining up with its title; the toolbar then sticks on the card's surface. Text that is capped by maxWidth wraps inside the cap rather than being cut, so nothing needs a mouse to read.
- An editable column marks its head with a pencil, so its cells can be found without hovering.

## States

- Loading keeps the head and the toolbar, and waits with skeleton rows in the columns' shape.
- Empty and could not load replace the rows and keep the head and the toolbar. Could not load names the system and offers Try again.
- A selected row takes the selected tint, and its checkbox says so; forced colours outline it.

## Copy

- Heads are short nouns: Client, Due, Amount. Empty says what is empty: "No invoices match these filters."
- Could not load names the system: "[Accounting system] is not responding."

## Rules

- The first column names the record. Seven columns at most; the rest belong in the detail view.
- Numbers are right-aligned in tabular figures, and exact.
- One density per table, never tighter than compact. Keep the phone list's meta line short.
- Selecting rows swaps the toolbar's filters for bulk actions. Those act only on rows on screen, with a count that says how many.
- With bulk actions and no filters the toolbar still keeps its row, saying how many rows there are in the table's noun (6 invoices, or 6 rows), where the selected count will stand: never blank, and selecting never moves the table.
- A report's totals go in totals, never in rows or a loose line under the table: a row in the body reads as one more record, and its empty cells say Not set.

## Review

- Selecting a row opened it, rows could not be reached by keyboard, and some data crashed it (round 1): checks select with Space and with a press, open with Enter, and tab through every row.
- Bulk approve acted on rows that were not on screen (round 3): bulk actions get the keys of selected rows on screen, and a check reads them.
- Tables kept their desktop layout at phone width (round 4): a check at 390px finds the list and nothing scrolling sideways.
- On a touch tablet the sort buttons were 16px and the row's name 20px, the only control that opens the row for a screen reader (a pilot's round 1): each now takes its whole cell as the tap area, and a check taps the top and the foot of the cell.
- A search that emptied the table said nothing, because the count in the footer unmounted with the rows (a pilot's round 1): the footer stays mounted under the empty state, out of sight.
- A selectable table with bulk actions and no filters had a blank band above it at 390 (a proof run, rounds 1 to 3): the band now holds the count, and a check selects a row and finds the table where it was.
- A report's totals were a sixth row with Not set in an empty cell, read as one more record (a pilot's round 4): totals is a row of its own in the table's foot, blank where it has no figure, and checks read it at 960 and at 390.

## Accepted

- The actions column's menu stands in for Menu until it lands in the kit: the same props and behaviour on the same primitive. Swapping it is one import.

## Open

- Up and Down between a list and its detail is still left to the page, as the reference left it.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.DataTable" caption="Invoices" columns="{{invoiceColumns}}" rows="{{invoices}}" selectable="{{yes}}" toolbar="{{toolbar}}" footer="{{pages}}" on-row-click="{{openInvoice}}"></x-import>
<p data-slot="example-status" class="type-meta text-text-muted">{{openedLine}} {{remindedLine}}</p>
```

## Scripted checks

- Enter on a head sorts by it, aria-sort says which way, and the change is read out
- Space selects a row and the toolbar shows the count, and selecting never opens the row
- With bulk actions and no filters the toolbar shows the count in the table's noun, and selecting a row never moves the table
- Shift with Space selects the run from the last row pressed
- Shift with a press selects the run too, and selects no text
- Enter on a row's name opens it
- Every row is reachable from the keyboard, in order
- A press anywhere on a row opens it, but never a press on its checkbox, its cell or its menu
- Bulk actions get the selected rows on screen, and only those
- Numbers sit right-aligned, exact, through the formatter, in tabular figures
- A missing value says so, never zero
- A totals row sits under the rows in their columns, stays last after a sort, and a cell it leaves out is blank
- At 390px the totals close the list, each figure named
- With rowHref each row's name is its link, and Enter follows it
- The head sticks while the rows scroll, and a focused row is never hidden under it
- A table taller than its box is a region named by its caption, which the arrow keys scroll
- At 390px of its own width the rows are a list, and nothing scrolls sideways
- At 390px a stack column keeps its second line: the naming column's leads the meta line
- At 390px, Space selects a row, Tab moves on to the row, and Enter opens it
- On a touch screen at 390px the checkbox, the row and its menu are big enough to press
- At 390px a column marked phone action stays on its row, beside the menu, and still works
- Loading keeps the head, says so once, and waits with skeleton rows
- Empty keeps the head and the toolbar, and says what is empty
- Under the empty state the footer stays mounted, out of sight, so its live count says nothing matches
- On a touch screen the sort buttons and each row's name take their whole cell, 40px at least, looking no different
- Could not load names the system, keeps the head, and offers Try again
- The row menu opens from the keyboard, Escape closes it at once, and focus goes back to its button
- Selected rows stay visible in forced colours, with no outline on a row at rest
- The head sits on surface-subtle in short uppercase labels, over hairlines in the line role, in both themes
- Select all selects the rows shown, and says mixed once one is cleared
- Wider than its box, it scrolls inside a named region, and the row menu sticks to the right edge
- Inside a card it draws no box, and its cells line up with the card's inset
- Reduced motion stands the skeletons still
