# NavItem

One destination on the rail: an icon, a label and an optional count.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | The destination, as people say it: Approvals. |
| `href` | `string` |  | Where it goes, through the system's link, so production gets client navigation. |
| `icon` | `IconName` |  | 18px on the rail. The icons-only rail shows nothing else, so every top-level item has one. |
| `current` | `boolean` | `false` | The page people are on: rail-selected with a hairline, a bar in rail-text-strong, and aria-current="page". |
| `count` | `number` |  | Work waiting there. Zero shows nothing. |
| `attention` | `boolean` | `false` | The count waits on the reader: it takes the highlight and reads 3 need you. Without it the count is grey and reads 3 waiting on others. |
| `sub` | `boolean` | `false` | A nested item under the one above: indented under its label, without an icon. The icons-only rail leaves it out. |
| `onClick` | `MouseEventHandler<HTMLAnchorElement>` |  | Runs as the link is followed, before the navigation. |

## Behaviour

- The current page carries aria-current="page". Counts are read as words after the label: Approvals, 3 need you (1 needs you) with attention, and Invoices, 12 waiting on others without.
- On the icons-only rail the label stays in the link for screen readers and shows as a tooltip to the right on hover, keyboard focus and a long press. The tooltip repeats the link's name, so it is heard once.
- Links render through the system's link, so production gets client navigation.

## Layout

- 36px tall, 44px on a touch screen, with an 18px icon. A long label wraps to a second line rather than hiding words behind a mouse.
- On the icons-only rail it is a 40px square, 44px on touch. A highlight count shrinks to a small chip at the icon's corner, still showing its figure; a grey count hides there and is still read.
- A nested item lines up under the label of the item above, with no icon.

## States

- The current page takes rail-selected with a 1px hairline in rail-line, and its text and icon take rail-text-strong. Hover takes rail-hover.
- The fill is a step off the rail, about 1.3:1, so a 3px bar at the item's start, in rail-text-strong, carries the state at 3:1 or more against the rail and the fill (WCAG 1.4.11).
- A count takes the highlight with on-highlight text when it waits on the reader, and rail-muted when it waits on someone else. On the current row a grey count switches to rail-text.
- Focus is drawn inside the item in rail-focus, because the rail's list scrolls and would clip a ring outside it. In forced colours the current page is outlined, with a double line when it also has focus.

## Rules

- Counts mean work: a highlight count is waiting on the reader, a grey count on someone else. Never a count of things nobody has to act on.
- Only rail-* tokens and the highlight live on the rail.

## Review

- The needs-you count was white on the highlight, at 1.12:1 (round 1). Its text is on-highlight, solved for contrast.
- The current page was marked by its fill alone, 1.32:1 on a dark rail (a second brand's round 2): the bar carries it at 3:1 or more.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="box-sizing: border-box; width: 256px;" class="rounded-rail border border-rail-line bg-rail p-3"><x-import component-from-global-scope="Jiffi.NavGroup" items="{{states}}"></x-import></div>
```

## Scripted checks

- The current page carries aria-current="page", and nothing else does
- The current page takes rail-selected with a hairline, and rail-text-strong
- The current page is marked at 3:1 or more, against the rail and against its own fill, in both themes
- The needs-you count is on-highlight on the highlight, at 4.5:1 or more, in both themes (round 1)
- Counts are read as words, and zero shows nothing
- A grey count waits in rail-muted, and switches to rail-text on the current row
- A nested item is indented under the label above, without an icon
- Items are 36px tall
- Items are 44px tall on a touch screen
- Focus is drawn inside the item in rail-focus, in both themes
- In forced colours the current page stays outlined, and nothing else is outlined at rest
- On the icons-only rail the label stays in the name, a needs-you count keeps its figure, and a nested item leaves
- On the icons-only rail keyboard focus shows the label as a tooltip to the right
- A long label wraps to a second line instead of being cut
