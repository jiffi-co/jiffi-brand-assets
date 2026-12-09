# Popover

A non-modal panel anchored to a control: a definition, a quick filter, a short edit.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | The trigger's words, and the panel's name when it has no title. |
| `icon` | `IconName` |  | An icon before the trigger's words. |
| `variant` | `"secondary" \| "ghost"` | `"secondary"` | The trigger's look. |
| `title` | `string` |  | A title at the top of the panel, which also names it. |
| `children` | `ReactNode \| ((close: () => void) => ReactNode)` |  | The panel. A function gets close, for a Save that closes it. |
| `placement` | `"bottom" \| "top" \| "right" \| "left"` | `"bottom"` | Where it opens. It flips to stay on screen. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Which edge of the trigger it lines up with. |
| `open` | `boolean` |  | Design mode: shows it open, in place, for a board, without taking focus. |
| `trigger` | `ReactElement` |  | A control of your own to open it, in place of the Button. It must take a ref. Built in script on a board. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |

## Behaviour

- Enter, Space or a press on the trigger opens it, and focus moves to the first control in the panel.
- It traps nothing. In the tab order it sits right after its trigger, though it opens in a portal: Tab from an open trigger goes into the panel, Tab from the end of the panel goes on to whatever follows the trigger and closes it, and Shift Tab from the start goes back to the trigger.
- Escape closes it and focus goes back to the trigger. A press elsewhere closes it and leaves focus where the press put it.
- A dialog named by its title, or by the trigger's words. It opens in a portal, flipping to stay on screen.
- Shown open for a design, it is a still picture under its trigger: it mounts no layer, so it takes no key, press or tab stop from the board.

## States

- Closed, open, and open in place for a design. It fades in and goes at once, so a panel on its way out never holds the next Escape. Reduced motion keeps the fade and drops the zoom. Forced colours keep its edge.

## Copy

- The trigger names what the panel holds (Status, Rename), and the title says what it does (Filter by status, Rename view).

## Rules

- For a short task beside its control. Anything longer, or anything that must be finished before going on, is a Dialog or a Sheet.
- A definition and nothing else is a Toggletip.
- One popover open at a time. A Save inside closes it, through the close function.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Popover" label="Status" icon="ListFilter" title="Filter by status"><div style="display: flex; flex-direction: column; gap: 4px;"><label style="display: flex; align-items: center; gap: 8px; min-height: 32px; font: 400 14px/20px var(--font-sans); color: var(--text);"><input type="checkbox" checked style="width: 16px; height: 16px; margin: 0; accent-color: var(--primary);">Overdue</label><label style="display: flex; align-items: center; gap: 8px; min-height: 32px; font: 400 14px/20px var(--font-sans); color: var(--text);"><input type="checkbox" checked style="width: 16px; height: 16px; margin: 0; accent-color: var(--primary);">Due soon</label><label style="display: flex; align-items: center; gap: 8px; min-height: 32px; font: 400 14px/20px var(--font-sans); color: var(--text);"><input type="checkbox" style="width: 16px; height: 16px; margin: 0; accent-color: var(--primary);">Paid</label></div><div style="display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px;"><x-import component-from-global-scope="Jiffi.Button" size="sm">Clear</x-import><x-import component-from-global-scope="Jiffi.Button" size="sm" variant="primary">Apply</x-import></div></x-import>
<x-import component-from-global-scope="Jiffi.Button" icon="Download">Export</x-import>
```

## Scripted checks

- Enter opens it, and focus moves into the named panel
- It traps nothing: Tab from the end of the panel goes on to what follows the trigger, and the panel closes
- Shift Tab from the start of the panel goes back to the trigger, and Tab goes back in
- Escape closes it, focus goes back to the trigger, and the next Escape goes to the layer below
- A press elsewhere closes it
- Open in place for a design, named, taking no focus, no key and no tab stop from the page
- The trigger grows to 44px on a touch screen
- Forced colours keep the panel's edge
