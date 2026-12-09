# Source

A citation chip under an answer: where a figure came from, linking to it.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `href` | `string` |  | Where the figure came from: the record, the report, the document. |
| `icon` | `IconName` | `"FileText"` | What kind of source it is. Decoration: the label says what it is. |
| `children` | `ReactNode` |  | The document and the place in it: "[March] ledger, [accounting system]", "[Invoice 1042], line 3". |
| `target` | `"_blank"` |  | Opens in a new tab, and says so to screen readers. |

## Behaviour

- A link named by its label, which says where it goes. The icon is hidden from screen readers.
- A source that opens in a new tab shows the external icon and adds "(opens in a new tab)" to its name.
- A label cut short shows in full on hover, on keyboard focus and on a long press. Its name is the full label either way.

## Layout

- 28px tall on a desktop and 44px on a touch screen: the chip itself is the target. Chips sit 8px apart and wrap.

## States

- Rest, hover, pressed and focus. Its edge holds 3:1 and its label 4.5:1 on the surface, in both themes.

## Copy

- Name the document and the place, not only the system: a row, a page, a record. A figure the assistant worked out names its inputs (from [12] invoices).

## Rules

- Every figure in an answer has a source. AIAnswer lays them out under the answer; one can also sit in the sentence it supports.
- It navigates, so it is a link, never a button.

## Review

- Its touch area was 2px short (round 6c).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: flex; flex-direction: column; gap: 12px; max-width: 560px;">
<p class="type-body" style="margin: 0; color: var(--text);">[3] invoices are overdue, worth [$4,280] in total. The oldest is [18] days late.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px;">
<x-import component-from-global-scope="Jiffi.Source" href="#march-ledger" icon="BookOpen">[March] ledger, [accounting system]</x-import>
<x-import component-from-global-scope="Jiffi.Source" href="#invoice-1042" icon="Receipt">[Invoice 1042], line 3</x-import>
<x-import component-from-global-scope="Jiffi.Source" href="#aged-receivables" icon="ChartColumn" target="_blank">[Aged receivables] report</x-import>
</div>
</div>
```

## Scripted checks

- A link named by its label, with the icon hidden
- A source that opens a new tab says so
- 28px on a desktop, above the 24px floor
- 44px on a touch screen, the full target, 8px apart
- The label holds 4.5:1 and the edge 3:1 on the surface, in both themes
- Focus shows the system's outline
- A label cut short shows in full on keyboard focus
