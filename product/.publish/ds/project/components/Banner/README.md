# Banner

A one-line Alert across the top of the page's content: sample data, read only, a source that is down, offline.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "info" \| "success" \| "warning" \| "danger" \| "ai"` | `"neutral"` | As Alert. Offline is neutral. |
| `title` | `ReactNode` |  | The state, in a few words: "[Source] is not responding". |
| `children` | `ReactNode` |  | The consequence, on the same line: "Invoices below are from 9:42 am." |
| `icon` | `IconName` |  | Replaces the tone's icon: WifiOff for offline, Lock for read only. |
| `actions` | `ReactNode \| FeedbackAction[]` |  | Buttons, or the same as data ({ label, variant, icon, href, onClick }). Under the text below 640px of the banner's width, beside it from 640px. |
| `onDismiss` | `() => void` |  | Shows a dismiss button. Leave it out while the state still applies. |
| `dismissLabel` | `string` | `"Dismiss: [title]"` | The dismiss button's accessible name. |
| `role` | `"alert" \| "status"` | `"status"` | status, because a banner is usually there on arrival. alert when it appears because something broke while the person was on the page. |

## Behaviour

- role="status" by default: a banner is usually there when the page arrives, and must not interrupt on every visit. role="alert" when it appears because something broke while the person was on the page.
- The dismiss button moves focus on to the next control, never the page body.

## Layout

- One line from 640px of its own width: the title in the label style, the consequence after it, the action at the end. Below 640px the action moves under the text.
- 48px tall with an action, and the dismiss button centred on the line.
- In a column that scrolls it keeps its height: the 48px floor is on its content, so it never replaces the banner's automatic minimum.

## States

- Sample data, read only, a source that is down, offline, and a source that is back (dismissible).

## Copy

- Name the state, then the consequence: "[Source] is not responding. Invoices below are from 9:42 am." A time is real, never in brackets.
- Offline: "You're offline. Changes will save when the connection is back."

## Rules

- One at a time, under the page header.
- Dismissible unless the state still applies: sample data and read only stay.
- Under a down source, the last good data stays on screen, marked with its time.
- A source behind the page that is down is warning, never danger: nothing the person did failed, its last good data still shows and the rest of the page works.
- Offline is a neutral banner that says changes will save when the connection is back.

## Review

- A starter showed its down source as a danger banner, against the pattern (a pilot's round 1). A down source is warning.
- A min-height on the banner let a short column that scrolls squash a two-line banner to 48px, its words over what came next (found beside a proof run's round 2).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Banner" title="Sample data">Figures and names on this screen are made up.</x-import>
<x-import component-from-global-scope="Jiffi.Banner" icon="Lock" title="Read only">You can view this pay run but not change it.</x-import>
<x-import component-from-global-scope="Jiffi.Banner" tone="warning" title="[Source] is not responding" actions="{{bannerRetry}}">Invoices below are from 9:42 am.</x-import>
<x-import component-from-global-scope="Jiffi.Banner" icon="WifiOff" title="You're offline">Changes will save when the connection is back.</x-import>
```

## Scripted checks

- A banner is a polite status, and an alert only when something broke while the person was there
- A source that is down is a warning, never danger, with its own icon
- From 640px a banner is one line, 48px tall at most
- In a short column that scrolls, a banner keeps its height and its words, and a one-line banner is still 48px
- Below 640px of its own width the action moves under the text
- Offline and read only carry their own icons, so the state never rides on colour
- Dismiss moves focus on to the next control, never the page body
- Words hold 4.5:1 on each banner's tint, in both themes
