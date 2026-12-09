# Tooltip

A short label on hover or keyboard focus.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `content` | `ReactNode` |  | One short sentence at most. Never the only home for something people need, and never interactive. |
| `placement` | `"top" \| "bottom" \| "right"` | `"top"` | Where it opens. It shifts to stay on screen. |
| `open` | `boolean` |  | Design mode: shows it open, in place, for a board. |
| `children` | `ReactNode` |  | The control it describes. It must be focusable; when nothing inside is, the wrapper takes focus instead. |

## Behaviour

- Shows on keyboard focus at once, and on hover after the provider's delay. It stays while the pointer is over it, and Escape closes it.
- On a touch screen a long press shows it without pressing the control, and a tap elsewhere hides it.
- It describes the control it wraps, which on a canvas sits inside a wrapper of its own, so it finds that control inside. A tooltip that repeats the control's name (IconButton's label) is not read a second time.
- Around a disabled control, which cannot take focus, the wrapper takes focus instead, so the reason is still reachable from the keyboard.
- It opens in a portal above everything and shifts to stay 8px clear of the screen's edge. Empty content mounts nothing, so it can never swallow a key.
- Shown open for a design, it is a still picture beside its control: it mounts no layer, so it takes no key, press or focus from the board. A picture does not shift, so give it room on the board.

## States

- Closed, open on each side, and open in place for a design. It fades in and goes at once, so a tooltip on its way out never holds the next Escape. Reduced motion keeps the fade and drops the zoom. Forced colours give it an edge.

## Copy

- One short sentence, no full stop when it is a fragment: "Exports the rows you can see, as a CSV file".

## Rules

- Never the only home for essential information, and never interactive: no links or buttons inside.
- The child must be focusable, so keyboard users get it too.
- A definition people need on touch is a Toggletip, as MetricCard's hint is.

## Review

- An invisible tooltip swallowed Escape in the phone drawer (round 3).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Tooltip" content="Exports the rows you can see, as a CSV file"><x-import component-from-global-scope="Jiffi.Button" icon="Download">Export</x-import></x-import>
<x-import component-from-global-scope="Jiffi.Tooltip" content="Last synced 8:50 am from [the accounting system]" placement="bottom"><x-import component-from-global-scope="Jiffi.Button" variant="ghost" icon="RefreshCw">Sync now</x-import></x-import>
<x-import component-from-global-scope="Jiffi.Tooltip" content="Only [finance leads] can approve"><x-import component-from-global-scope="Jiffi.Button" variant="primary" disabled="{{yes}}">Approve</x-import></x-import>
```

## Scripted checks

- Shows on keyboard focus, describes the control, and Escape hides it while focus stays
- Around a disabled control the wrapper takes focus, so the reason is reachable from the keyboard
- Stays while the pointer is over it
- A long press on a touch screen shows it without pressing the control, and a tap elsewhere hides it
- Escape is never swallowed by a tooltip that is not showing
- It shifts to stay on screen
- Open in place for a design, on each side, taking no focus, no key and no press from the page
- Its words hold 4.5:1 against its fill, in both themes
- Forced colours give it an edge
