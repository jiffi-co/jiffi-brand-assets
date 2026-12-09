# Sidebar

The rail: the product lockup, search or ask, the navigation groups and the signed-in person.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `product` | `string` | `the name in lib/product.ts` | The product's name for the lockup at the top. |
| `home` | `string` |  | Where the lockup links. Without it the lockup is not a link. |
| `collapsed` | `boolean` | `false` | Icons only, 72px wide, with the labels as tooltips. Inside AppShell the shell's width decides. |
| `search` | `string \| false` | `"Search or ask"` | The search or ask button's label, or false for none. It shows when onSearch is set. |
| `shortcut` | `string` | `"⌘K"` | The key hint, in its Mac form; Ctrl K elsewhere. Command K or Control K runs onSearch from anywhere. An empty string turns both off. |
| `onSearch` | `() => void` |  | Opens the command menu. |
| `user` | `{ name: string, role?: string, src?: string }` |  | The signed-in person, at the foot. |
| `onUser` | `() => void` |  | Pressing the account button. Without it the person shows, and nothing is pressable. |
| `account` | `ReactNode` |  | Replaces the account button: a WorkspaceSwitcher. Built in the board's script on a canvas. |
| `groups` | `NavGroupProps[]` |  | The navigation as data, for a canvas: each is a NavGroup's props, with its items. |
| `footer` | `NavItemProps[] \| ReactNode` |  | Settings and help, above the account. |
| `autoHeight` | `boolean` | `false` | Its height follows its contents instead of filling its container. |
| `label` | `string` | `"Main"` | Names the navigation landmark. |
| `children` | `ReactNode` |  | NavGroups, when they are not given as groups. |

## Behaviour

- One nav landmark named Main holds all of it: the lockup, search, the groups, the footer and the account button.
- The account button is named "[name], [role], account menu". Without onUser the person shows and nothing is pressable.
- Command K or Control K runs onSearch from anywhere, while typing too. The hint shows the right key for the device and hides on touch; a screen reader hears the shortcut from aria-keyshortcuts, not as part of the button's name.
- Icons only, the labels stay for screen readers and show as tooltips on hover, keyboard focus and a long press. The tooltips mount only then: a tooltip left mounted while hidden holds the next Escape.
- The lockup and the symbol take the logo made for the rail's ground, from the rail's tone in each theme (Logo's rail colour), so a direction whose class recolours the rail moves the mark with it.

## Layout

- In the brand's shell form: against the window edge, square, with a hairline on its inner side, or floating 8px in with the rail's corners and a hairline all round when the brand floats its panels.
- The groups scroll between the top and the foot, and focus is drawn inside the items there. The footer and the account stay put.
- Icons only, it is 72px wide: the lockup becomes the brand's symbol in the rail's rendition (a Home control for a brand with no symbol, whose full logo is too wide at its minimum), search an icon button, the items 40px squares and the account its avatar. It switches by its own width, so the server and a canvas draw it right before any script runs.

## Rules

- Eight top-level items at most, in groups under short uppercase labels, with settings and help in the footer.
- Only rail-* tokens and the highlight count live on the rail, and focus there uses rail-focus. Whether the rail carries the brand is a brand-to-product decision; without one it is a quiet surface.

## Review

- An invisible tooltip swallowed Escape in the drawer (round 3): tooltips mount only on the icons-only rail.

## Accepted

- Icons only from 1024 to 1279px of shell, with the labels as tooltips. Full labels at that width take a fifth of a laptop screen from the work.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Sidebar" style="display: block; width: 256px; height: 620px;" product="[Front desk]" home="#home" groups="{{groups}}" footer="{{footer}}" user="{{user}}" on-user="{{openAccount}}" on-search="{{openSearch}}"></x-import>
<p style="margin: 0; color: var(--text-muted);" data-sidebar-output="">Search opened {{searches}} times. Account opened {{accounts}} times.</p>
```

## Scripted checks

- The lockup draws the logo made for the rail's ground, and a direction's class moves it with the rail, in both themes
- The lockup's mark shows on the rail: some ink of it stands 3:1 from the rail, in both themes
- A control put on the rail draws in the rail's colours, so it reads on a dark rail, in both themes
- One nav landmark named Main holds the lockup, search, the groups, the footer and the account button
- The account button is named [name], [role], account menu, and pressing it calls onUser
- Command K or Control K runs onSearch from anywhere, while typing in a field too
- The search button is named by its label, with the shortcut in aria-keyshortcuts and the hint on show
- On the full rail no tooltip is mounted, so none can hold an Escape (round 3)
- Icons only, it is 72px wide: the symbol, a search icon, 40px items and the avatar
- Icons only, every label stays in its name and shows as a tooltip on keyboard focus
- Icons only, a tooltip shows on hover too, and Escape closes it
- Focus on the rail is drawn in rail-focus, in both themes
- On a touch screen search, the items and the account button are 44px tall at least
- Without onUser the person shows, and nothing is pressable; autoHeight follows the contents
- In forced colours the current page stays outlined
