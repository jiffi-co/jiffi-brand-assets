# ToastRegion

The queue that shows, times and pauses toasts.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `ToastItem[]` |  | The toasts as data ({ id, message, tone, icon, action, onAction }), for a board or a product that keeps them in its own state. Without it the region shows the queue ToastRegion.show() fills. |
| `onDismiss` | `(id: string) => void` |  | Called when a toast's time is up, its action ran or Escape closed it. With items, remove it here. |
| `onAction` | `(id: string) => void` |  | Called when a toast's action is pressed, after the item's own onAction. |
| `inline` | `boolean` | `false` | Renders in place instead of fixed to the window, for a board. |
| `label` | `string` | `"Notifications"` | The region's accessible name. |

## Showing a toast

| Call | What it does |
| --- | --- |
| ToastRegion.show("[3] invoices sent.", { tone: "success", action: "Undo", onAction }) | Adds a toast to the queue from anywhere and returns its id |
| ToastRegion.show(message, { id }) | Replaces the queued toast with that id |
| ToastRegion.dismiss(id) | Removes one toast. With no id, removes them all |

## Behaviour

- A region named Notifications holds a polite live list. Each new toast is read once; toasts already there when it loads are not read.
- Every clock stops while the pointer is over the toasts, focus is inside them or the page is hidden, and starts again from where it stopped once none of those holds.
- Alt T moves focus to the newest toast's action, or to the toast when it has none. The shortcut belongs to the region fixed to the window; a board's inline regions leave it alone. Tab reaches the toasts in reading order too, and Escape closes the toast that has focus.
- When the toast holding focus goes (its action, Escape or its time), focus returns to where it came from, then the page title, then main: never the page body.

## Layout

- Fixed to the window at the bottom centre, measuring the window as its container.
- It sits 24px above the bottom edge, and 88px above it below 640px to clear the phone action bar. The safe area is added to both.
- Three at once, oldest at the top, newest nearest the bottom edge. Each toast is as wide as its sentence and never wider than the screen.

## States

- Empty, which still renders the live list so the first toast is read. One to three toasts. A queue waiting its turn. inline, in place on a board.

## Copy

- A toast is read aloud on its own, so its sentence must make sense without the screen.

## Rules

- Mount one region near the root, so toasts outlive navigation.
- 5 seconds, or 8 when a toast carries an action such as Undo.
- Errors that need action are Alerts. The region only confirms what has been done.
- A toast that goes on its own is a time limit (WCAG 2.2.1). The clocks stop for hover, focus and a hidden page, and Undo is never the only way back: the action it reverses can also be undone where the record lives.

## Open

- Sonner, the starter's toast library, pauses on hover but not on focus, so the region keeps its own clocks. The sonner primitive is left unpatched and unused.
- Swipe to dismiss is not built. Toasts go on their own, and Escape closes one from the keyboard.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ToastRegion" inline="{{yes}}" items="{{queued}}" label="Notifications (queued)"></x-import>
```

## Scripted checks

- A new toast is announced politely, and nothing speaks on load
- A toast goes after 5 seconds, or 8 with Undo
- Hovering pauses the toasts, and leaving starts their clocks from where they stopped
- Focus pauses them too, and Tab reaches Undo in reading order
- A hidden page pauses the toasts too, so nobody returns to find Undo gone
- Undo by keyboard in a board's region: Enter undoes, and focus goes back to where it came from
- Alt T reaches Undo from anywhere on the page; Enter undoes and focus goes back where it was
- Escape closes the toast that has focus and puts focus back
- A toast dismissed from outside while it holds focus still sends focus back, never to the page body
- Three show at once and the rest wait their turn, oldest first
- Queued toasts keep Undo at 44px on touch
- Mounted in the product, a shown toast sits at the bottom centre, clear of the phone action bar
- On a wider window it sits 24px above the bottom edge
