# IconButton

An icon-only button.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `icon` | `IconName` |  | The icon, from the system's vocabulary. |
| `label` | `string` |  | Required. Its accessible name and its tooltip. Name what it acts on: More actions for [record]. |
| `variant` | `"ghost" \| "secondary" \| "primary" \| "danger"` | `"ghost"` | What the action is to the view. See Variants. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px square; 40, 44 or 48px on a touch screen. |
| `tooltipOpen` | `boolean` |  | Shows the tooltip in place, for a design. Leave it unset in product code. |
| `disabled` | `boolean` | `false` | Faded and unpressable. Say why nearby. |
| `onClick, form, name and the rest` | `native` |  | Every native button prop passes through to the button. |

## Variants

| Variant | Use |
| --- | --- |
| ghost | The default. Toolbars, dense rows, a row's overflow menu |
| secondary | Standing alone on a surface, such as previous and next |
| primary | Send, in a composer that has no other primary |
| danger | Remove one thing in place, such as an attachment |

## Behaviour

- A real button: Enter and Space press it, and focus stays on it.
- The label is its accessible name, so screen readers hear it once. The tooltip shows the same words on screen and is not read again as a description.
- The tooltip shows on hover and on keyboard focus, never on a tap. Escape hides it and focus stays put.
- It forwards its ref and passes every other prop to the button, so a Menu or Popover can use it as a trigger.

## Rules

- Only for actions people know by their icon: more, close, refresh, copy, previous, next. Anything less obvious is a text Button.
- The label names what it acts on: More actions for [record], never More.
- Ghost in toolbars and dense rows, 8px from its neighbours.

## Review

- Targets came in short across the rounds (section 2.5): every size is measured, on a desktop and on touch.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.IconButton" icon="Ellipsis" label="More actions for [Invoice 1042]"></x-import>
<x-import component-from-global-scope="Jiffi.IconButton" icon="RefreshCw" label="Refresh [invoices]"></x-import>
<x-import component-from-global-scope="Jiffi.IconButton" icon="Copy" label="Copy link to [Invoice 1042]" variant="secondary"></x-import>
<x-import component-from-global-scope="Jiffi.IconButton" icon="Send" label="Send [message]" variant="primary"></x-import>
<x-import component-from-global-scope="Jiffi.IconButton" icon="X" label="Remove [receipt.pdf]" variant="danger"></x-import>
```

## Scripted checks

- Its label is its accessible name, and the tooltip is not read again
- Keyboard focus shows the label as a tooltip, and Escape hides it while focus stays
- Enter and Space press it, and focus stays on it
- Every size is square: 32, 36 and 44px
- Touch sizes grow to 40, 44 and 48px
- Focus shows the system's outline in the focus colour, in both themes
- Focus stays visible in forced colours
- The tooltip renders in place for a design, without hover or focus
- A disabled icon button keeps its name and cannot be pressed
