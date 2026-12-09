# EmptyState

Says what is empty and what to do next.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"page" \| "section" \| "compact"` | `"section"` | page when the empty thing is the whole page, section inside a card or pane, compact in narrow places. |
| `picture` | `string \| ReactNode` |  | The brand's character or illustration for this state: its file, or an element. Decorative, so it never carries the meaning. |
| `icon` | `IconName` |  | An icon in a quiet tile, for a brand with no character. Ignored when there is a picture. |
| `title` | `ReactNode` |  | What is empty, as a sentence: "No clients yet." |
| `children` | `ReactNode` |  | What to do next, in a line. |
| `actions` | `ReactNode \| FeedbackAction[]` |  | Buttons, or the same as data ({ label, variant, icon, href, onClick }). The way out of the empty state. |
| `flat` | `boolean` | `false` | Drops its own surface and edge, for inside a card, a pane or a table body. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2 for page, 3 otherwise` | The title's level. Pass 1 when the empty state is the whole page, so the page keeps one h1. |

## Kinds

| Kind | Example | Character state, if any |
| --- | --- | --- |
| Nothing yet | "No clients yet." with Add client | Building or reading |
| No results | "No invoices match these filters." with Clear filters | Inspecting |
| All done | "All caught up. Nothing is waiting on you." | Calm |
| Could not load | "We couldn't load invoices. [Source] is not responding." with Try again | Needs a person |
| No access | Who can grant access, and a link back | Neutral |
| Not found | A link to the list it belonged to | Inspecting |

## Behaviour

- The title is a real heading at headingLevel. The picture and the icon are decoration (alt="", aria-hidden): the words carry the state.
- A picture loads at once, because it is often the largest thing on screen, unless the state is compact.

## Layout

- Centred. The title, then a line of body capped at the measure, then the actions, which wrap under each other when they run out of room.
- page: the display title style when the brand uses one for titles, and a 160px picture. section: the large heading and 112px. compact: the heading, meta text, small buttons and 64px.
- Without a picture, an icon sits in flow above the title: 24px on a page, 20px otherwise, in a quiet colour and with no tile. A tile above a heading is the generic feature-card template.

## States

- The six kinds in the table, in three sizes, standing alone or flat inside a card.

## Copy

- Say what is empty, then what to do: "No clients yet. Add your first client to start sending invoices."
- Could not load names the system: "We couldn't load invoices. [Source] is not responding." Never a vague apology in place of the cause.

## Rules

- page when the empty thing is the whole page, section inside a card or pane, compact in narrow places.
- Inside a table it replaces the rows and keeps the header and the toolbar.
- A brand with no character or illustrations passes neither picture nor icon, or an icon only.
- The character for mess stands for the system's mess, never the person's own mistake.

## Open

- The reference's character prop took a state name from the brand's pack. The kit carries no pack, so picture takes the pose's file or element instead.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.EmptyState" size="page" icon="Users" title="No clients yet." actions="{{addClient}}">Add your first client to start sending invoices.</x-import>
```

## Scripted checks

- headingLevel sets the title's level: 2 for a page, 3 otherwise, or the level it is given
- Title sizes step down: display for a page, heading in a section, the small heading when compact
- The picture is decoration, loading at once unless the state is compact; an icon is hidden too, and has no tile
- Flat drops its own surface and edge; on its own it sits on the surface with a hairline
- Actions sit centred under the words, the primary first
- Title and body hold 4.5:1 on the surface, in both themes
