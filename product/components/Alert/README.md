# Alert

A message inside a page or card: what happened, what it means, what to do.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "info" \| "success" \| "warning" \| "danger" \| "ai"` | `"neutral"` | What kind of message it is. Each tone has its own icon, so colour is never the only signal. See Tones. |
| `title` | `ReactNode` |  | What happened, in a few words. |
| `children` | `ReactNode` |  | What it means and what to do. |
| `icon` | `IconName` |  | Replaces the tone's icon with a more specific one: Lock for read only, WifiOff for offline. |
| `actions` | `ReactNode \| FeedbackAction[]` |  | Buttons, or the same as data ({ label, variant, icon, href, onClick }) so a board can pass them. Under the text below 640px of the alert's width, beside it from 640px. |
| `onDismiss` | `() => void` |  | Shows a dismiss button. Focus then moves on to the next control, never the page body. |
| `dismissLabel` | `string` | `"Dismiss: [title]"` | The dismiss button's accessible name. |
| `role` | `"alert" \| "status"` | `alert for danger and warning, status for the rest` | Pass status for a problem already showing when the page loads, so a screen reader does not interrupt with it on every visit. |

## Tones

| Tone | Icon | Use |
| --- | --- | --- |
| neutral | Info | Facts with no status: read only, a tip, offline |
| info | Info | Something to know before acting |
| success | CircleCheck | A finished change worth keeping on screen |
| warning | TriangleAlert | Heads up: due soon, stale, near a limit, a source that is down while its last good data still shows |
| danger | CircleAlert | Something failed: a section that could not load, a save or a sync that did not go through |
| ai | Sparkles | What the assistant made or suggested |

## Behaviour

- danger and warning are role="alert", read out at once. Every other tone is role="status", read when the reader is free.
- A problem already showing when the page loads takes role="status", so it does not interrupt on every visit.
- The dismiss button is named "Dismiss: [title]". Pressing it moves focus to the next control, then the page title, then main: never the page body.
- The icon is decoration: the title and body carry the meaning.

## Layout

- Measures its own width. Under 640px the actions sit under the text, lined up with it. From 640px they sit beside it, centred on the text.
- Actions and dismiss are 32px tall, 40px on touch.

## States

- Six tones, each on its own tint and edge. With or without a title, actions and dismiss.

## Copy

- State, then consequence, then the fix: "[Source] is not responding. Invoices below are from 9:42 am." with Try again.
- Name the system that failed and what still works. Never a vague apology in place of the cause, and never blame the person.

## Rules

- Use the lightest feedback that works: an inline Field message first, then an Alert, a Banner, a Toast, and a Dialog last.
- A partial outage leaves the rest of the screen working: say which source is down and when it was last checked.
- Actions are Buttons (Try again). A link only when it goes somewhere.
- Errors that need action stay on screen as an Alert, never in a Toast.

## Review

- Focus fell to the page body after an action removed what had focus (rounds 3 and 4). Dismiss moves it on.

## Open

- A lone icon wants a tooltip as well as a name, which IconButton supplies. The dismiss button is named but has no tooltip until it uses IconButton.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Alert" icon="Lock" title="Read only">You can view this pay run but not change it. Ask [Sam Lee] for edit access.</x-import>
<x-import component-from-global-scope="Jiffi.Alert" tone="info" title="Pay runs lock at 5 pm on Thursdays">Changes made after that go into next week's run.</x-import>
<x-import component-from-global-scope="Jiffi.Alert" tone="success" title="[Accounting system] connected">Invoices sync every [15] minutes. The last sync was at 9:40 am.</x-import>
<x-import component-from-global-scope="Jiffi.Alert" tone="warning" title="Your [accounting system] connection expires in [3] days" actions="{{reconnect}}">After that, invoices stop syncing.</x-import>
<x-import component-from-global-scope="Jiffi.Alert" tone="danger" title="Overdue invoices could not load" actions="{{retry}}">[Accounting system] did not answer. Everything else on this page is up to date.</x-import>
<x-import component-from-global-scope="Jiffi.Alert" tone="ai" title="The assistant drafted [3] replies">Read them before they go. Nothing is sent until you press Send.</x-import>
```

## Scripted checks

- Danger and warning interrupt; every other tone is a polite status
- A problem already showing when the page loads is a polite status
- Every tone carries its own icon and words, never colour alone
- Actions sit under the text below 640px of the alert's own width, beside it from 640px
- Dismiss is named for the alert, and focus moves on to the next control, never the page body
- Each tone's words hold 4.5:1 on its tint and the icon 3:1, in both themes
- Actions and dismiss grow to 40px on touch
- Forced colours keep each alert's edge, and no button draws an outline at rest
