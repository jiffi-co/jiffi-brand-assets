# Card

The container on the canvas: a title, an optional description and actions, a body and a footer.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | Says what the card shows, in sentence case. Never a small uppercase label above it. |
| `description` | `ReactNode` |  | One line under the title. |
| `actions` | `ReactNode` |  | Buttons at the top right. They stay pressable when the card is a link. |
| `footer` | `ReactNode` |  | A row under a hairline, on the subtle surface. |
| `icon` | `IconName` |  | An icon before the title, in the muted text colour. |
| `href` | `string` |  | The title becomes a link that covers the card; buttons inside stay pressable. |
| `chevron` | `boolean` | `false` | A chevron at the end of the title's line, the cue that the whole card opens something, as ListRow has. Use it with href. |
| `flat` | `boolean` | `false` | Inside a pane: no shadow. |
| `interactive` | `boolean` | `false` | Lifts on hover. |
| `selected` | `boolean` | `false` | The selected tint and a 2px edge. Say it in words in the card too. |
| `flush` | `boolean` | `false` | No body padding, for tables and lists. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title is an h2 by default. Its size follows the level. |
| `as` | `"div" \| "section" \| "article" \| "li"` | `"div"` | The element the card is. |

## Behaviour

- With href the title is the link and it covers the whole card, so a press anywhere opens it. Buttons in the header and footer sit above it and stay pressable.
- The title is a real heading, an h2 unless headingLevel says otherwise, so cards sit in the page's outline.

## Layout

- The title's size follows its level, so the outline shows on screen too: heading-lg for a card that is a section of the page (h2), heading for a card under a section heading (h3), heading-sm below that (h4).
- Header actions centre on the title's first line while the title keeps 8rem beside them. In a card too narrow for both they drop below the title and its description, never past the card's edge. The inset steps from 24px to 16px when the card itself is under 360px wide.
- In a column that scrolls, as a flex or a grid item, a card keeps its content's height and the column scrolls. It clips its corners with overflow: clip: an overflow: hidden box is a scroll container, whose automatic minimum size is 0.

## States

- selected takes the selected tint with a 2px edge, outlined in forced colours. interactive lifts on hover, the movement only under motion-safe. flat drops the shadow.

## Rules

- Never a card inside a card: a card inside another draws its content without a box.
- The title says what the card shows, with no small uppercase label above it. One idea per card: a card that needs tabs is a page.

## Review

- An uppercase kicker sat above card titles, which the craft gate bans (round 1).
- Cards shrank inside a phone's scrolling main and hid the checkout's total (a proof run, round 2).
- Three cards came to 240px each at 820: a header action ran past its card and was cut off, and the title beside it broke one word to a line (a proof run, round 3).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="max-w-lg"><x-import component-from-global-scope="Jiffi.Card" title="June pay run" description="Approved by [Sam Lee] on [3 June]." actions="{{els.exportAction}}" footer="Synced with [the payroll system] 2 hours ago"><p class="max-w-measure type-body text-text">[14] payslips are ready to send. Staff get theirs by email the moment you send them.</p></x-import></div>
```

## Scripted checks

- Cards in a row end their footers on one line, the body taking a stretched card's space
- A linked card's chevron ends the title's line, is decoration, and the card is still one link
- Titles are h2 by default, and h3 or h4 when asked
- No kicker above the title: the title opens the card, in sentence case
- Never a card inside a card
- As a link it opens from anywhere on the card, and its buttons stay pressable
- The keyboard reaches the title link, then the button, with the system's outline
- Its hairline and shadow come from the theme, in both themes
- A narrow card steps its inset down to 16px
- A header action sits on the title's line while there is room, and drops below the title, inside the card, when there is not
- In a short column that scrolls, as a flex or grid item, a card keeps its content's height and the column scrolls
- Selected stays visible in forced colours
