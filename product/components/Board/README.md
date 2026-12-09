# Board

Records in columns by stage, for work that moves through steps.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `columns` | `{ id: string; title: string; attention?: boolean }[]` |  | The stages, in order. attention makes a column's count the highlight, read as 3 need you. |
| `cards` | `{ id: string; column: string; title: string; meta?: string; badge?: { label: string; tone?: BadgeTone }; person?: string; href?: string }[]` |  | The records, each naming its column. Their order in the list is their order in the column. |
| `label` | `string` |  | Names the board for screen readers: Jobs by stage. |
| `onMove` | `(move: { id: string; column: string; index: number }) => void` |  | Called after a card moves, by its menu or a drag. The board shows the move at once; keep it in your data here. |
| `onOpen` | `(id: string) => void` |  | Opens a card that has no href. The title becomes its button. |
| `noun` | `[string, string]` | `["item", "items"]` | What a count is read as, one and many: ["job", "jobs"]. |
| `loading` | `boolean` | `false` | Skeleton cards in each column, said once as Loading [label]. |
| `error` | `ReactNode` |  | The cards could not load: name the system that failed. Cards given stay, as the last good copy. |
| `empty` | `ReactNode` | `"Nothing here yet"` | What an empty column says, in a dashed space a card can be dropped into. |

## Behaviour

- Moving never depends on dragging. Every card has a Move button, named Move [card], whose menu moves it to any other column, or up and down its own. It is the keyboard path and the single-pointer path (WCAG 2.5.7).
- After a move by the menu, focus stays on the card in its new place, on its Move button. A drag keeps focus wherever it was.
- Every move is announced politely: Moved [card] to [column], or its place within the column (Moved [card] to 1 of 3 in [column]).
- A mouse drags a card from anywhere on it. On a touch screen the grip handle drags, so a swipe on a card still scrolls the page. A line shows where it will land, the column under it takes the hover wash, and the board scrolls when the card nears its edge. Escape puts it back. The press that ends a drag never opens the card.
- Each column is a list labelled by its name, with the count in words. Each card's title is its link or button and covers the card; the Move button sits above it.

## Layout

- Columns share the board's width, 240px at least, and the board scrolls sideways when they do not fit. Under 640px of its own width each column takes most of the width and snaps into place, with the next one peeking in.
- A card follows ListRow: the title in bold, a meta line saying what it is and what is next, then the person and a badge on a line of their own, so a badge is never squeezed to its dot.

## States

- Rest, hover, focus, being moved (lifted and following the pointer, outlined in forced colours), and just moved (a moment in the highlight's quiet ground). Under reduced motion a moved card appears in its new place; otherwise it travels there.
- A column count is grey, or the highlight with attention, and zero shows nothing. An empty column says so in a dashed space a card can be dropped into.
- Loading shows skeleton cards and says Loading [label] once. An error names the system and keeps the cards.

## Copy

- Columns are stages in a word or two (To quote, Booked). Cards name the record, then what it is and what is next ([Client], quote due Fri).
- The menu's actions are Move to [column], Move up and Move down.

## Rules

- For work that moves through stages. A list that only needs sorting or filtering is a DataTable.
- One state per card, as a Badge with the system's status words. A count that waits on the reader takes attention; the rest stay grey.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Board" label="Jobs by stage" columns="{{columns}}" cards="{{cards}}" noun="{{jobNoun}}"></x-import>
```

## Scripted checks

- The Move menu moves a card by keyboard, the move is announced, and focus stays on the card in its new column
- Move up and Move down reorder a column from the keyboard, announced with the card's place
- A card dragged with the mouse lands where it is dropped, the move is announced, and the drop does not open it
- Escape during a drag puts the card back where it was, and nothing is announced
- A card let go far outside the board goes back where it was, never into the nearest column
- Column counts are read in words, the attention count takes the highlight, and an empty column shows no count
- Each card's title is its link, and its Move button names the card
- On a touch screen the Move button grows to 40px and the drag handle shows
- A moved card travels to its new place
- Under reduced motion a moved card appears in place, with no movement
- Forced colours keep the card being moved and the drop line visible
- Card text holds 4.5:1 on the card, in both themes
- Loading says so once, and an error names the system and keeps the cards
- Under 640px of its own width each column takes most of the width and snaps
