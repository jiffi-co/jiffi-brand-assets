# PageHeader

The top of every page: breadcrumbs, the title with its status badges, a description, the actions, and Tabs underneath.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | The noun people use: Clients, [Client name]. Never Dashboard. |
| `description` | `ReactNode` |  | One line under the title, capped at the measure. |
| `breadcrumbs` | `Array<{ label: string, href?: string }>` |  | From two levels deep: the trail down to this page, which comes last. |
| `actions` | `ReactNode` |  | The secondary actions, as Buttons. Built in the board's script on a canvas. |
| `primary` | `ReactNode` |  | The one primary action, last on the right. On a phone inside AppShell it moves to the bar at the foot. |
| `meta` | `ReactNode` |  | Badges beside the title, such as SampleBadge or a status. |
| `headingLevel` | `1 \| 2 \| 3` | `1` | The title's level. 1 on a page, where it is the only h1. |
| `children` | `ReactNode` |  | Tabs, under the header. |

## Behaviour

- The title is the page's only h1, focusable from script only, so focus can land there after an action removes the control people pressed. PageHeader.focusTitle() does that, and leaves focus alone when it is already somewhere useful.
- On a phone a long title is cut at two lines. The heading keeps the whole title, so a screen reader hears it all, and once it is cut the title is a button that shows it whole, on a tap or from the keyboard, and says whether it is expanded.
- Inside AppShell on a phone, the primary moves to the bar at the foot, unless a tab bar has that place.

## Layout

- Breadcrumbs, then the title in the title style with its badges beside it, then the description, capped at the measure. The actions sit on the right, the primary last. Tabs run underneath.
- By its own width: under 640px actions with a labelled control drop below the title, filling the row. Icon buttons alone, such as the overflow left once the primary has gone to the foot, stay at the end of the title's row, never on a row of their own.

## Rules

- One title per screen, the page's only h1, in the title style. The title is the noun people use, never Dashboard. One primary at most, on the right.
- Breadcrumbs from two levels deep only.

## Review

- Long names overflowed the phone title (round 3).
- Once the primary moved to the foot, the overflow sat alone on a row under the title (a proof run, round 3). Icon buttons alone now stay on the title's row.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.PageHeader" style="display: block; width: 100%;" heading-level="{{h2}}" title="[Northside Dental]" description="A client since [March 2023], with three sites and a service visit every month." breadcrumbs="{{trail}}" meta="{{ui.meta}}" actions="{{ui.actions}}" primary="{{ui.primary}}">
<x-import component-from-global-scope="Jiffi.Tabs" label="Client sections" tabs="{{sections}}"></x-import>
</x-import>
```

## Scripted checks

- The title is the page's only h1 by default, focusable from script only
- headingLevel sets the title's level
- Wide, breadcrumbs lead, the badges sit beside the title, and the actions sit right with the primary last
- On a phone a long title is cut at two lines, and the heading's name is the whole title (round 3)
- Once cut, the title is a button that shows it whole, from the keyboard
- On a touch screen a tap shows the whole title
- On a phone the actions drop below the title and fill the row
- On a phone, once the primary has gone to the foot, an overflow left alone stays on the title's row (a proof run)
- A title that fits is plain text, not a button
- focusTitle puts focus on the title when focus fell to the page body, and leaves it alone otherwise
