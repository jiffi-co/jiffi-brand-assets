# PhoneTabBar

Three to five top-level places at the foot of a phone app.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Array<{ label: string, href: string, icon: IconName, count?: number, attention?: boolean }>` |  | Three to five places, each a link. |
| `value` | `string` |  | The current place's href: it takes aria-current="page". Nothing is current until it is set. |
| `label` | `string` | `"Main"` | Names the navigation for a screen reader. |

## Behaviour

- From NavItem: a nav landmark over a list of links, aria-current="page" on the current place, counts read as words after the label (Approvals, 3 need you; Invoices, 12 waiting on others), and zero shows nothing.
- Links render through the system's link, so production gets client navigation.

## Layout

- Each place is 48px tall, at least the 44px a thumb needs, with 8px between places and the icon over a one-word label. The current place's icon sits in rail-selected with a hairline, under a 3px bar in rail-text-strong along the top: the fill is a step off the bar, about 1.3:1, so the bar carries the state at 3:1 or more (WCAG 1.4.11).
- It keeps clear of a phone's home indicator. Inside AppShell it takes the foot on a phone, and the page's primary stays in its header.

## States

- The current place takes rail-text-strong, and in forced colours an outline. A count sits on the icon's corner: the highlight with on-highlight text when it waits on the reader, the rail edged in rail-muted when it waits on someone else, so it reads as a count and not a stray figure.

## Rules

- Three to five places, each one word. More than five belong in the drawer.
- (practice) The phone's foot belongs to the tab bar or to the page's primary, never both. Decide per product.

## Review

- The current place was marked by the icon's fill alone, 1.32:1 on a dark bar, and a grey count's hairline edge did not show, so it read as a stray digit (a second brand's round 2).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="width: 390px;" class="outline outline-line"><x-import component-from-global-scope="Jiffi.PhoneTabBar" items="{{four}}" value="#approvals"></x-import></div>
```

## Scripted checks

- A nav named by its label, with a link per place and aria-current="page" on the current one
- Nothing is current until value is set
- Counts are read as words, and zero shows nothing
- On a touch screen every place is 44px tall at least, with 8px between places
- The needs-you count holds 4.5:1, in both themes
- The current place is marked at 3:1 or more against the bar and the icon's fill, and a grey count's chip edge shows, in both themes
- Each label holds 4.5:1 on the bar, in both themes
- The keyboard reaches each place, with the focus ring drawn inside it
- In forced colours the current place is outlined, and nothing else is at rest
