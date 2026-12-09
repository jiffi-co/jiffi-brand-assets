# NavGroup

NavItems on the rail under a short uppercase label, optionally collapsible.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | A short label, shown in capitals: Work. Leave it out for the group at the top of the rail. |
| `collapsible` | `boolean` | `false` | The label becomes a button that opens and closes the group. |
| `defaultOpen` | `boolean` | `true` | Whether a collapsible group starts open. |
| `items` | `NavItemProps[]` |  | The items as data, for a canvas: each is a NavItem's props. |
| `children` | `ReactNode` |  | NavItems, when they are not given as items. |

## Behaviour

- A list named by its label, so a screen reader hears Work, list, 3 items. A group with no label is a plain list.
- A collapsible group's label is a button with aria-expanded and aria-controls. Enter or Space opens and closes it, and the list it controls stays in the page while closed, hidden.
- On the icons-only rail the label stays for screen readers, a hairline stands in for it between groups, and every group shows its items, because there is no label to press.

## Layout

- The label is 28px tall, in the eyebrow style and rail-muted, lined up with the items' icons. Items sit 2px apart. A nested item leaves the icons-only rail with its list item.

## Rules

- Eight top-level items at most across the rail, in groups under short labels: Work, Money, Insights. Settings and help go in the Sidebar's footer, not a group.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="box-sizing: border-box; width: 256px;" class="rounded-rail border border-rail-line bg-rail p-3"><x-import component-from-global-scope="Jiffi.NavGroup" label="Work" items="{{work}}"></x-import></div>
```

## Scripted checks

- A list named by its label, with an item per destination
- A collapsible group opens and closes from the keyboard, and says which it is
- Under reduced motion the chevron turns at once, without the transition
- With motion, the chevron turns as the group opens
- A collapsible label is 28px, 40px on a touch screen
- On the icons-only rail the labels still name the lists, a hairline stands in for them, and closed groups show their items
- The label is the eyebrow style in rail-muted, lined up with the items' icons
