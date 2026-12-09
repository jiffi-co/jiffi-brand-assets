# DescriptionList

Label and value pairs for a record's details, in two columns or stacked.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `{ label: string; value?: ReactNode; badge?: { label: string; tone?: BadgeTone }; empty?: string; total?: boolean }[]` |  | The pairs, in order. A missing value shows `empty`, "Not set" by default. A badge shows on its own, or after the value when both are given. `total` marks the sum of the items above it: under a rule, in the strong style. |
| `layout` | `"columns" \| "stacked" \| "lines"` | `"columns"` | Columns: label beside value, stacking under 420px of its own width. Stacked: label above value, for side panes. Lines: label and value on one line at any width, the value at the end in tabular figures, for order lines, a receipt or a breakdown. |
| `loading` | `boolean` | `false` | The labels stay; each value waits as a skeleton. |

## Layout

- Columns give the label a third and the value two thirds. Under 420px of its own width the list stacks by itself, label above value, whatever the window.
- Long values wrap, unbroken ones (an email, an ID) included, rather than widening the list.
- Lines keep each label and its value on one line at any width, a phone's included: the value at the end, in tabular figures, and a long label wraps beside it. A value takes up to two thirds of the line, and a longer one wraps there, left-aligned: its box sits at the end of the line, and its lines start at the box's left. The label is the line itself, so it takes the text colour. A total sits under a rule in text-strong.

## States

- A missing value says so: "Not set", or the item's own empty text. Never blank, never a zero nobody measured.
- Loading keeps the labels and shows a skeleton for each value; the list is marked busy.

## Rules

- Labels in text-subtle, values in text.
- A state is a badge with its word, so it never rides on colour alone.
- Order lines, a receipt, a price breakdown: lines, never columns, a List or a DataTable, which all put the value under its label on a phone.

## Review

- A checkout's order lines read as a form at 358px, each price under its label and left-aligned, so a run drew the receipt by hand (a proof run, round 2). Lines hold label and value on one line at any width.
- A value that wrapped in lines read right-aligned, its lines ragged on the left (a proof run, round 3). A wrapped value now reads from the left, its box still at the end.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="rounded-md border border-line bg-surface p-5 max-w-2xl"><x-import component-from-global-scope="Jiffi.DescriptionList" items="{{invoice}}"></x-import></div>
```

## Scripted checks

- Columns sit side by side on a wide list
- Under 420px of its own width the list stacks, label above value
- A missing value says so, never blank
- An item with a value and a badge shows both, the value first
- Labels are text-subtle and values text, in both themes
- Lines keep each label and value on one line at any width, the value at the end in tabular figures
- In lines a value that wraps reads left-aligned, its box still at the end of the line (a proof run)
- In lines the total sits under a rule, label and value in text-strong
- Loading keeps the labels, marks the list busy and waits with skeletons
