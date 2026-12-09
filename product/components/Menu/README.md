# Menu

Actions on one thing, opened from an overflow button or any trigger.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Array<MenuAction \| "separator" \| { group: string }>` |  | Each action is { label, icon, description, shortcut, danger, disabled, checked, onSelect }. Six or fewer is best. |
| `trigger` | `ReactElement` |  | What opens it, such as a Button. Without one, a ghost icon button with three dots. On a canvas, built in the board's script. |
| `label` | `string` |  | Names the trigger: More actions for [record]. Needed when the trigger has no text. |
| `align` | `"start" \| "center" \| "end"` | `"end"` | Which edge of the trigger it lines up with. |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | The side it prefers. It flips to stay on screen. |
| `inline` | `boolean` | `false` | Draws the open menu in place, with no trigger and no portal, for a design on a canvas. |
| `open` | `boolean` | `false` | Shows it open under its trigger, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. |

## Behaviour

- Opens in a portal, never clipped by a table or card, and flips to stay on screen. It copies the theme of its trigger.
- From the keyboard, focus moves to the first action. Up, Down, Home and End move, typing a letter moves to the action that starts with it, and Enter chooses.
- An action's single-key shortcut runs it while the menu is open, unless Root turns single-key shortcuts off.
- Escape closes it at once, with no exit animation that would keep it live, and focus is back on the trigger the moment it closes. Disabled actions stay visible, are skipped and do nothing.
- An action that opens a confirmation hands focus back to the menu's trigger when the confirmation closes.
- Drawn for a design (inline or open), it is a still picture with no live layer, so the board keeps its Escape key and gains no hidden tab stops.

## States

- The action in hand takes the hover tint and a 1px control edge, with a 2px focus ring drawn inside it from the keyboard.
- A checked action shows a check in the icon's place. Destructive actions are in danger text.

## Copy

- Actions are verbs, one to three words, in sentence case: Download PDF, Move to folder, Delete invoice.

## Rules

- Six actions or fewer is best. Destructive actions go last, after a separator, and open a confirmation.
- Group labels only when there are two kinds of action. A menu is for actions; a choice of value is a Select.

## Review

- Tab out of an open menu jumped to the top of the page (round 2).
- The action in hand needed a visible edge and a 2px ring (round 3).

## Accepted

- Tab inside an open menu keeps focus in the menu, as the menu library does. Escape and a choice both close it, so it is safe from the keyboard, and overriding the library would break on its next release.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Menu" label="More actions for [Invoice 1042]" items="{{overflowItems}}"></x-import>
<p style="margin: 0; color: var(--text-muted);" data-menu-output="">Last chosen: {{chose}}</p>
<x-import component-from-global-scope="Jiffi.Dialog" open="{{confirm}}" on-close="{{closeConfirm}}" width="{{w400}}" title="Delete [Invoice 1042]?" description="It goes for good, with its payment history." footer="{{ui.confirmFooter}}"></x-import>
```

## Scripted checks

- From the keyboard it opens on the first action, and Up, Down, Home and End move, skipping a disabled one
- Typing a letter moves to the action that starts with it
- A single-key shortcut runs its action while the menu is open, then the menu closes and focus returns to the trigger
- With single-key shortcuts turned off in Root, a key only moves to the action that starts with it
- Enter chooses the action in hand; Escape closes it and returns focus to the trigger
- Tab in an open menu keeps focus in the menu, never the top of the page (round 2)
- The action in hand takes the hover tint and a control edge, with a 2px ring inside it from the keyboard (round 3)
- Actions are 36px tall
- Actions are 44px tall on a touch screen, and the keys hide
- A destructive action is in danger text, and a disabled one stays visible
- A disabled action does nothing when pressed
- It opens in a portal, outside its example, and flips to stay on screen
- The open menu takes the theme of its trigger
- Opened from a dark region of a light page, the menu copies the region's theme
- In forced colours the action in hand stays outlined
- inline and open draw still pictures: no live layer takes Escape, and no hidden tab stop appears
- Escape closes it at once, and focus is on the trigger the moment it closes
- An action that opens a confirmation hands focus back to the trigger when the confirmation closes
- A checked action shows its check, and choosing another moves it
