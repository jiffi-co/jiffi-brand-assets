# Button

The pressable action.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "brand" \| "danger" \| "danger-solid" \| "link"` | `"secondary"` | What the action is to the view. See Variants. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen. |
| `icon` | `IconName` |  | An icon before the label. |
| `iconRight` | `IconName` |  | An icon after the label, for a menu or a step forward. |
| `loading` | `boolean` | `false` | Keeps the width, shows a spinner, sets aria-busy and ignores presses. It stays focusable. |
| `disabledReason` | `string` |  | Why it cannot be pressed yet: Confirm 2 checks first. It stays focusable and aria-disabled, says why in a tooltip and its description, and ignores presses. Prefer it to disabled. |
| `block` | `boolean` | `false` | Fills its container's width. |
| `href` | `string` |  | Renders a link that looks like a button. Links navigate; buttons act. |
| `disabled` | `boolean` | `false` | Faded and unpressable. Say why nearby or in a tooltip. |
| `onClick, form, name and the rest` | `native` |  | Every native button prop passes through to the button. |

## Variants

| Variant | Use |
| --- | --- |
| primary | The one thing the view is for. Once per view |
| secondary | The default. Every other action |
| ghost | Toolbars, dense rows, tertiary actions |
| brand | Brand moments only (ask, a first run, a finish). Never beside a primary |
| danger | A destructive action in flow. Archive can be undone, so it is a normal button |
| danger-solid | Only a destructive dialog's final confirm, with the count |
| link | An inline text action |

## States

- Loading keeps the width, shows a spinner, sets aria-busy and aria-disabled, and ignores further presses. It stays focusable, so focus never drops.
- Disabled says why, nearby or in a tooltip. It keeps pointer events, so the tooltip still shows.
- disabledReason is the way to say not yet: the button stays focusable and aria-disabled, its reason shows in a tooltip on hover, focus and a long press, a screen reader hears it after the name, and presses do nothing. A bare aria-disabled still hears the press, for a control that explains itself when pressed (an empty Ask moves focus to its field).
- Disabled and aria-disabled fade alike, to the opacity-disabled token.

## Copy

- One to three words, verb first, in sentence case: Approve, Save draft, Delete 3 invoices.
- Never Submit, OK or Click here. While loading, the label says what is happening (Saving…).

## Rules

- Secondary then primary, right-aligned, with Cancel immediately left of the primary.
- Prefer an enabled button that explains the problem when pressed to a disabled one.

## Review

- loading did not block a second press (round 1).
- A disabled Approve said nothing about why (a pilot's round 1): disabledReason says why, stays focusable and swallows the press.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Button" variant="primary" icon="Check">Approve</x-import>
<x-import component-from-global-scope="Jiffi.Button">Save draft</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="ghost" icon="Pencil">Edit</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="brand" icon="Sparkles">Ask</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="danger" icon="Archive">Archive</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="danger-solid">Delete 3 invoices</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="link">View invoice</x-import>
```

## Scripted checks

- A loading button ignores a second press and keeps focus
- A button that cannot be pressed yet stays focusable, says why, and ignores presses
- Disabled and aria-disabled fade alike, to the opacity-disabled token
- Every button is at least 32px tall, and 40px on a touch screen
- Touch sizes grow to 40, 44 and 48px
- Focus shows the system's outline, in both themes
