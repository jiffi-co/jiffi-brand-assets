# WorkspaceSwitcher

Choosing the account, workspace or client someone is working in, from the account button.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `user` | `{ name: string, role?: string, src?: string }` |  | The signed-in person: the account button shows them. |
| `workspaces` | `Array<{ value: string, name: string, role?: string }>` |  | Every workspace the person can switch to, the current one included. role is theirs there, shown under its name. |
| `value` | `string` |  | The current workspace's value. It shows on the account button. |
| `onChange` | `(value: string) => void` |  | Called with the chosen workspace's value. The product switches, then sets value. |
| `items` | `MenuEntry[]` |  | More of the account menu after a separator: settings, help, sign out. As Menu's items. |
| `label` | `string` | `"Workspaces"` | The workspaces' group label in the menu. |
| `open` | `boolean` | `false` | Shows the menu open, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. |

## Behaviour

- From Sidebar: it opens from the account button, named "[name], [workspace], [role], account menu": the two lines it shows come first, then the person's role there.
- From Menu: the menu opens in a portal and flips to stay on screen. From the keyboard focus moves to the first workspace; Up, Down, Home and End move, and Enter chooses. Escape closes it at once and focus is back on the account button.
- The current workspace carries a check. Choosing another calls onChange, focus goes back to the account button, which now shows the new workspace, and a polite status says where the person is now: Now in [workspace]. Never for the workspace the page loads in.
- On the icons-only rail the account button is the avatar alone, with the person and the workspace as its tooltip, and the menu opens beside the rail.

## Layout

- At the foot of the rail the menu opens above the button, lined up with its left edge; outside a rail, below it. It is at least as wide as the button.
- The name and the workspace wrap rather than cut short, and the button grows past 48px to hold them, so they read whole under WCAG 1.4.12 text spacing.

## Rules

- (practice) The current workspace shows on every screen where the rail does. Under 1024px of shell it is in the drawer, so name the workspace on the page when it matters there.
- Workspaces first, then the account's own actions after a separator, with sign out last.

## Review

- Under WCAG 1.4.12 text spacing the account button cut the person's name short, readable whole only in its accessible name (a pilot's round 1).

## Open

- Under 1024px of shell the current workspace shows only with the drawer open. A product whose people switch often should name it on the page as well.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="padding-top: 150px;"><x-import component-from-global-scope="Jiffi.Sidebar" style="display: block; width: 256px;" auto-height="{{yes}}" product="[Front desk]" groups="{{groups}}" account="{{ui.railAccount}}"></x-import></div>
<p style="margin: 12px 0 0; color: var(--text-muted);" data-switcher-output="">In the product: {{ws}}</p>
```

## Scripted checks

- Under WCAG 1.4.12 text spacing the name and the workspace wrap and read whole, never cut
- The account button is named [name], [workspace], [role], account menu, and shows the current workspace
- From the keyboard: Enter opens on the current workspace's group, arrows move, Enter switches, and focus returns to the account button
- The status is quiet for the workspace the page loads in
- End reaches sign out, and Escape closes the menu at once with focus on the account button
- At the foot of the rail the menu opens above the button, at least as wide
- The open menu takes the theme of the rail, in both themes
- On a touch screen the account button is 44px tall at least
- Open for a design, it is a still picture: no focus guard, no swallowed Escape, no hidden tab stop
- On the icons-only rail the account button is the avatar, with a tooltip, and the menu opens beside the rail
