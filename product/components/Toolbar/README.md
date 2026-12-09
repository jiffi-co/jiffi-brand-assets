# Toolbar

One row of search, filters and view controls above a table or list, wrapping on narrow screens.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | Required. Names the group for screen readers ([Record] filters). |
| `children` | `ReactNode` |  | Search first, then filter chips, a Spacer, then the view switcher and secondary actions. |
| `selectedCount` | `number` | `0` | How many rows are selected. Above zero, the filters give way to the bulk actions. |
| `bulkActions` | `Array<{ label: string; icon?: IconName; variant?: "secondary" \| "primary" \| "danger"; disabled?: boolean; onSelect?: () => void }>` |  | The actions for the selected rows, as data, so a board can pass them. They act only on rows on screen. |
| `onClearSelection` | `() => void` |  | Clears the selection. Focus then goes back to the filters, never to the page body. |
| `summary` | `ReactNode` |  | With no filters, what the row says while nothing is selected: the count of what it acts on (12 issues), in the quiet text style. DataTable gives its own. |
| `sticky` | `boolean` | `true` | Sticks to the top of the scrolling area on the canvas colour while the table scrolls, except on a screen under 560px tall. |

## Behaviour

- A group named by its label. Tab moves through its controls in reading order; each control keeps its own keys (arrows in a segmented control).
- It is a group rather than an ARIA toolbar, because that role promises arrow keys between controls, which would fight the search field's caret.
- With rows selected, the filters give way to a selection row: the count, the bulk actions and Clear selection. The count is announced politely as it changes.
- Pressing Clear selection, or a bulk action that ends the selection, puts focus on the first control in the filters, never on the page body.

## Layout

- Wraps by its own width, never the window. Controls stay 8px apart, and rows 8px apart when they wrap.
- 12px of padding above and below its controls: it sits 12px above its table, and rows sliding under it while it sticks never touch the controls.
- At least 36px tall in both modes, 44px on touch, so selecting rows never moves the table.
- With no filters its row holds the summary, the count of what it acts on in the quiet text style, where the selected count will stand: never a blank band, and the same height when rows are selected. Clearing the selection then puts focus on the next control, the table's select-all.
- While it sticks, its scroller's scroll-padding-top reaches its foot, so a control Tab or Shift+Tab brings into view never comes to rest beneath it. On a screen under 560px tall (200% zoom on a laptop, a phone on its side) it stops sticking, because it would take most of the screen.

## States

- The filters stay mounted while rows are selected, so a search someone typed or a chip they pressed is still there when the selection clears.

## Rules

- Search first, then filter chips, a Spacer, then the view switcher and secondary actions.
- Keep the row to one size of control: chips are 32px, so the switcher and buttons beside them are sm.
- Bulk actions act only on rows on screen, and the count says how many.

## Review

- Focus fell to the page body after clearing a selection (rounds 3 and 4, section 2.6): a scripted check presses Clear selection from the keyboard.
- At 200% and 400% zoom, Shift+Tab up a list left the focused row under the sticking toolbar (WCAG 2.4.11, a pilot's round 1): checks tab up a list under it, and look on a short screen.
- A selectable table with bulk actions and no filters kept an empty row for them, a blank band above the table at 390 (a proof run, rounds 1 to 3). Collapsing it moved the table under the pointer at the moment of selection, which is worse, so the row says how many there are.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Toolbar" label="[Invoice] filters">
<x-import component-from-global-scope="Jiffi.SearchField" placeholder="Search [invoices]" shortcut="/" size="sm" class="w-56"></x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n12}}" attention="{{yes}}">Needs approval</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n4}}">Draft</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n31}}">Overdue</x-import>
<x-import component-from-global-scope="Jiffi.Spacer"></x-import>
<x-import component-from-global-scope="Jiffi.SegmentedControl" label="[Invoice] layout" options="{{layouts}}" default-value="list" size="sm"></x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="ghost" size="sm" icon="Download">Export</x-import>
</x-import>
```

## Scripted checks

- A group named by its label
- The Spacer pushes the view controls to the far end
- Controls sit 8px apart
- In a narrow space it wraps, and nothing overflows
- Selecting rows swaps the filters for the count and the bulk actions
- Clearing the selection from the keyboard puts focus back in the filters, never on the page body
- With no filters it shows the count, not a blank band, keeps its height through a selection, and clearing puts focus on the next control
- The selected count is announced politely
- It sticks to the top on an opaque canvas while the table scrolls, in both themes
- While it sticks, Shift+Tab up the list never leaves the focused row under it
- On a screen under 560px tall it stops sticking, and keeps nothing clear for itself
- Selecting rows never changes its height
- On touch the controls grow and stay 8px apart
