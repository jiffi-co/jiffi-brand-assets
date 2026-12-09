# SideNav

In-page navigation for settings and long documents.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Array<string \| { label: string; href: string; icon?: IconName }>` |  | A string links to #its-slug on the same page: Billing goes to #billing. |
| `value` | `string` |  | The current item: its href, or for a string item its slug. Nothing is current until it is set. |
| `label` | `string` | `"On this page"` | Names the navigation for a screen reader: Settings sections. |

## Behaviour

- A nav landmark named by label, over a list of links. The current item carries aria-current.
- The page decides what is current through value. The component never guesses from the scroll position, so a scroll spy lives in the page, where it can be tested with the sections.
- Links render through the system's link, so production gets client navigation.

## Layout

- It sticks 24px from the top beside the sections it lists, and fills the column it is given. Items are 36px tall, 44px on a touch screen.

## States

- The current item takes selected-strong and a 1px ring in selected-line, and stays outlined in forced colours.

## Rules

- Beside a settings page's sections or a long document. For sections of one record, use Tabs.

## Review

- The current item had no ring (round 4).
- A scroll-spy bug followed (round 5).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.SideNav" label="Settings sections" items="{{sections}}" value="billing"></x-import>
```

## Scripted checks

- A nav named by its label, with a link per item; a string links to #its-slug
- The current item takes selected-strong and a ring (round 4)
- In forced colours the current item stays outlined
- Nothing is current until value is set (round 5)
- value matches an item's href
- Items are 36px tall, and it sticks beside the sections it lists
- Items are 44px tall on a touch screen
- Links show the system's focus ring, in both themes
