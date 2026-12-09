# List

A column of ListRows: records on phones, inboxes, queues, and the left pane of list and detail.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Array<ListRowProps & { id?: string \| number }>` |  | The rows as data, which a canvas needs: ListRow's props, and an id that keeps a row steady. ListRows as children work too. |
| `boxed` | `boolean` | `true` | The surface, a hairline and radius-md around the rows. Inside a card the card is the box, so it draws none. |
| `divided` | `boolean` | `true` | Hairlines between rows. |
| `loading` | `boolean` | `false` | The rows wait as skeletons, and the list says it is loading, once. |
| `loadingRows` | `number` | `3` | How many skeleton rows stand in. |
| `loadingLeading` | `"avatar" \| "icon" \| "none"` |  | What leads each skeleton row: the rows' avatar, their icon tile, or nothing. Taken from the items when there are any, nothing otherwise. |
| `empty` | `ReactNode \| { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }` | `"Nothing to show yet."` | What an empty list says: a sentence, the same as data, or an EmptyState. |
| `error` | `ReactNode \| { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }` |  | What it says when its rows could not load, naming the system: a sentence, the same as data, or an EmptyState. |
| `onRetry` | `() => void` |  | Adds Try again to the error. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The level of an empty or error state's title. |
| `children` | `ReactNode` |  | ListRows, in product code. |

## Behaviour

- A list, and its rows list items, so a screen reader says how many there are and where each one sits.
- Each row that opens a record is one tab stop. Tab moves row to row, through any control a row carries.
- Loading says so once, through a polite status; the skeleton rows are hidden from screen readers.

## Layout

- Boxed: the surface, a hairline and radius-md, with hairlines between rows. The first and last rows round their corners to the box, so a tint never squares them off.
- Inside a card the card is the box: the list draws none, so there is never a card inside a card, and its rows line up with the card's 24px inset.
- Rows wrap under 480px of the list's own width (ListRow).

## States

- Loading: skeleton rows in the rows' shape, an avatar and two lines.
- Empty: what is empty, in place of the rows. Could not load: which system failed, in place of the rows, with Try again when onRetry is given.

## Copy

- Empty says what is empty: "Nothing is waiting on you." Could not load names the system: "[Payroll system] is not responding."

## Rules

- Records on a phone, an inbox, a queue, the left pane of list and detail. Records people compare across columns are a DataTable.
- Take the rows as items on a canvas: a row mounted on its own inside a list is not a list item.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="max-w-xl"><x-import component-from-global-scope="Jiffi.List" items="{{inbox}}"></x-import></div>
```

## Scripted checks

- Up and Down move between the rows that open something, Home and End to the ends, and Tab leaves the list
- Rows are list items, direct children of one list, as many as there are rows
- Boxed by default: the surface, a hairline and radius-md, in both themes
- A hairline between rows, and none above the first
- Inside a card it draws no box, and its rows line up with the card's inset
- Unboxed, it draws no box
- Loading says so once, and waits with skeleton rows hidden from screen readers
- An empty list says what is empty, in place of the rows
- Could not load names the system, and Try again works from the keyboard
