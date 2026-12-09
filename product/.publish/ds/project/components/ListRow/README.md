# ListRow

One record in a List: a lead, a bold title, a meta line, and a trailing badge, value or chevron.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | Names the record, in bold. |
| `meta` | `ReactNode` |  | What it is, and what is next: "Invoice 1042 · due Friday". |
| `avatar` | `string \| { name: string; src?: string }` |  | A person: their name, which draws their initials on a tint, or a name and a photo. |
| `icon` | `IconName` |  | An icon tile, for a record that is not a person. Ignored beside an avatar. |
| `badge` | `{ label: string; tone?: "success" \| "warning" \| "danger" \| "info" \| "ai" \| "highlight" \| "neutral" } \| ReactNode` |  | One badge at the end of the row. Under 480px of list it moves under the text, whole. |
| `badges` | `Array<{ label: string; tone?: "success" \| "warning" \| "danger" \| "info" \| "ai" \| "highlight" \| "neutral" }>` |  | Badges on a line of their own under the meta line, as a table's phone list shows them. |
| `trailing` | `ReactNode` |  | A value at the end, such as an amount, in tabular figures. |
| `chevron` | `boolean` | `false` | A chevron at the end, for a row that opens a record. |
| `selected` | `boolean` | `false` | The open row: the record shown beside the list. The strong tint, an edge, and aria-current. |
| `unread` | `boolean` | `false` | Shows a dot, and adds (unread) for screen readers. |
| `href` | `string` |  | Opens a record: the whole row is one link, named by its title. |
| `onClick` | `() => void` |  | Opens a record or acts: the whole row is one button. |
| `leading` | `ReactNode` |  | A control before the lead, such as a selection checkbox. Pressing it never opens the row. |
| `action` | `ReactNode` |  | A control at the far end, such as the row's menu. It stays pressable and stays on the right. |

## Behaviour

- With href or onClick the whole row is one link or button, named by its title and described by its meta line and badge. Tab reaches it once; Enter opens it.
- A leading checkbox and an action at the end sit above the row's link and stay pressable. Pressing them never opens the row.
- unread shows a dot and adds (unread) to the row's name for screen readers.
- The open row carries aria-current, so a screen reader says which record is beside the list.

## Layout

- On a wide list, long text in a row that opens is cut with an ellipsis, and shows in full on hover, on keyboard focus and on a long press. A row that opens nothing wraps instead, because nothing could show the rest.
- Under 480px of list the row wraps: the text runs to as many lines as it needs, and a badge, or a value beside a badge, moves under it, whole. A short value alone stays on the right, beside the title. The action stays on the right. On a wider row the text keeps at least 192px, and a badge that would take it moves under the text, whole, too.
- 16px in from the list's edges, 24px inside a card, lining up with its title; 12px above and below. An avatar is 40px beside a meta line, 32px without one. A leading checkbox sits on the title's line.

## States

- Hover takes the hover wash and a press the pressed wash, on rows that open.
- selected marks the open row: selected-strong with a selected-line edge, and quiet text turns text-muted. Focus draws 4px inside that edge, in text-strong, so a focused open row shows both, at 3:1 or better in both themes.
- unread adds the dot, in the highlight role, which forced colours keep as a marked area.

## Copy

- The meta line answers what it is, and what is next: "Timesheet · 38.5 h · waiting 2 days".

## Rules

- The meta line answers "what is it, and what is next". A badge is never squeezed to its dot.
- One badge at the end. More than one state belongs in badges, on a line of their own.
- In a list beside its detail, the open row is selected. Up and Down between rows is left to the page, as the reference left it.

## Review

- The selected row showed no focus (round 2): a check tabs to the open row and measures the ring against its tint, in both themes.
- Badges were squeezed to their dots (round 4): a check measures the badge whole beside a long title, and under it on a narrow list.

## Accepted

- Focus on the open row draws in text-strong rather than the focus colour. The fixture's dark focus colour held 2.8:1 on the dark selected tint, under the 3:1 a focus ring needs; text-strong holds it in both themes.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="max-w-xl"><x-import component-from-global-scope="Jiffi.List" items="{{anatomy}}"></x-import></div>
```

## Scripted checks

- A row that opens is one link across the whole row, named by its title, and Enter opens it
- Unread shows a dot and says (unread) to screen readers
- A row that opens nothing is no link, and its text wraps rather than being cut
- A row that opens is read once, through its link: its content is hidden and inert, so nothing in it takes focus
- Focus shows on the open row, inside its edge, at 3:1 or better against its tint, in both themes
- The open row says so: aria-current, the strong tint and its edge, and its meta turns text-muted
- Beside a long title a badge keeps its whole word, and the title is cut instead
- On a crowded row the title keeps its room, and the badge and value move under it, whole
- A cut title shows in full on hover, and on keyboard focus
- Under 480px of list the row wraps, and the badge moves under the text, whole
- Under 480px of list a short value alone stays on the right, beside the title
- An action at the end stays pressable, and a press elsewhere on the row opens it
- Forced colours keep the open row and focus visible, with no outline at rest
- On a touch screen the row and its action are big enough to press
