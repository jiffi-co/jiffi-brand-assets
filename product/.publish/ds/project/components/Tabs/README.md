# Tabs

Sections of one page or record, with optional counts.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tabs` | `Array<string \| TabOption>` |  | Strings, or { value, label, count, countLabel, attention, icon, id, panelId }. Two to seven. A plain string takes its label as a slug for its value: Opening hours is opening-hours. |
| `value` | `string` |  | The open tab, read from the URL. A tab's value, so the slug for a plain string (opening-hours), never its label: a label matches nothing and the first tab opens. |
| `defaultValue` | `string` |  | The tab open at first when nothing controls it. The first tab by default. Like value, the slug, never the label. |
| `onChange` | `(value: string) => void` |  | Called with the new value. Put it in the URL. |
| `label` | `string` |  | Names the row of tabs for a screen reader: Invoice sections. |
| `children` | `ReactNode` |  | The open tab's panel. Leave it out when the page renders the panel itself, with the tab's id and panelId. |

## A tab's fields

| Field | What it does |
| --- | --- |
| value | URL-friendly: the label as a slug by default, so Line items is line-items |
| count | Shown beside the label. Zero shows nothing |
| countLabel | What a screen reader hears for the count: 3 overdue. 12 items by default, or 3 need you with attention |
| attention | The count waits on the reader, so it takes the highlight, as on the rail |
| id, panelId | For a panel the page renders elsewhere: the panel takes role tabpanel and aria-labelledby the tab's id |

## Behaviour

- Tab enters at the open tab. Left, Right, Home and End move the selection and the focus together.
- Each tab has an id and a panelId, and its panel has role tabpanel and aria-labelledby, with its own focus ring.
- A count is read as words: Line items, 12 items. When the tabs do not fit, the row scrolls sideways and the tab in hand scrolls into view.
- A tab given as a plain string takes its label as a slug for its value: Opening hours is opening-hours. value and defaultValue take that slug, never the label; a label passed there matches nothing and the first tab opens.

## Layout

- Underlined: a full-width row on a hairline, with the first label flush with the title above it. Focus is drawn inside the tab, because the row scrolls and would clip a ring drawn outside it.

## States

- The open tab takes text-strong and a 2px primary underline. An attention count takes the highlight.

## Rules

- Two to seven tabs. Each keeps its own scroll and filters, and the open tab is in the URL.

## Review

- Arrows moved the selection but not the focus (round 1).
- A tab opened from the URL showed an empty record in the starter (round 4).
- A grey count meant nothing to a screen reader (round 5).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Tabs" label="Invoice sections" tabs="{{invoiceTabs}}" value="{{tab}}" on-change="{{setTab}}">
<p style="margin: 0; max-width: 34em;" data-tabs-panel-text="">{{panelText}}</p>
</x-import>
<p style="margin: 12px 0 0; color: var(--text-muted);" data-tabs-output="">In the address: ?tab={{tab}}</p>
```

## Scripted checks

- Tab enters at the open tab
- Left, Right, Home and End move the selection and the focus together (round 1)
- Values are URL-friendly, and the open tab's panel is a tabpanel labelled by its tab (round 4)
- A count is read as words (round 5)
- The open tab takes text-strong and a 2px primary underline, and an attention count the highlight
- Focus is drawn inside the tab, so the scrolling row never clips it, in both themes
- When the tabs do not fit, the row scrolls sideways and the tab in hand scrolls into view
- In forced colours the open tab keeps its underline and nothing else is outlined
- Tabs are 40px tall, on a touch screen too
