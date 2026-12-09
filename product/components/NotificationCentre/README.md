# NotificationCentre

The events for the signed-in person, opened from the header or the rail.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `{ id: string; text: string; time: string; icon?: IconName; tone?: "neutral" \| "success" \| "warning" \| "danger" \| "info" \| "ai"; unread?: boolean; href?: string }[]` |  | Newest first. Each names who did what, and the assistant's take the ai tone. |
| `onRead` | `(ids: string[]) => void` |  | Called with the ids marked read: one as it is opened, every unread one from Mark all as read. Keep it in your data here. |
| `onOpen` | `(id: string) => void` |  | Opens a notification that has no href, and closes the panel. |
| `label` | `string` | `"Notifications"` | The trigger's name and the panel's title. |
| `open` | `boolean` |  | Design mode: shows the panel open under its trigger, as a still picture with no live layer. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The panel title's level. |
| `loading` | `boolean` | `false` | Skeleton rows in the panel, said once as Loading notifications. |
| `error` | `ReactNode` |  | The notifications could not load: name the system that failed. Items given stay, as the last good copy. |
| `empty` | `ReactNode` | `"No notifications yet."` | What the panel says when there is nothing in it. |

## Behaviour

- A bell button opens it: a Popover on a wide screen, and a Sheet from the side on a phone, where the window is under 640px. Enter, Space or a press opens it; Escape closes it and focus goes back to the bell.
- The bell's name carries the unread count in words: Notifications, 3 unread. When the count changes, a polite status says so once: 1 new notification. 4 unread, then 3 unread as one is read, and No unread notifications.
- Each notification is one link or button, named by what happened and when, then unread while it is, so the name starts with what is on screen. Opening one marks it read. One with somewhere to go closes the panel as it goes; one with nowhere to go is only marked read, and focus stays on it.
- Mark all as read marks every unread one, and focus moves to the first notification, because the button goes.
- Shown open for a design, it is the Popover's still picture: no layer, so the board keeps its keys and tab order.

## Layout

- The popover is 384px, never wider than the screen less 16px, and its list scrolls past 384px. The sheet fills a phone in the shell's form, against the edges or 8px in when the rail floats, with Mark all as read at its foot.
- Each line is its icon tile, by kind and tone as a Timeline's, then what happened, then when. Unread lines are in the label weight, say Unread after the time, and carry a dot in the highlight; read lines are quieter.

## States

- A count in the highlight, and zero shows nothing. Unread, read. Loading shows skeleton rows and says Loading notifications once. Empty says so. An error names the system and keeps the items given.
- Forced colours keep the count and the unread dots, as marked areas, and the word Unread.

## Copy

- Each line names who did what, in the past tense or as a request: [Sam Lee] asked you to approve [14] timesheets. The assistant's lines name the assistant, so the ai tone is never the only clue.
- Times as people read them: Today, 9:41 am.

## Rules

- For events that concern the person signed in. Something that went wrong while they were there is an Alert or a Toast, not a notification.
- A highlight count is waiting on the reader: unread notifications are. Zero shows nothing.
- Unread is said in a word on screen, never by the dot, the weight or the colour alone: the dot can be a low-contrast brand colour, and forced colours keep only the dot and the weight.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.NotificationCentre" items="{{notificationItems}}"></x-import>
<x-import component-from-global-scope="Jiffi.Button" size="sm" icon="Plus" on-click="{{addNotification}}">Send a test notification</x-import>
<x-import component-from-global-scope="Jiffi.NotificationCentre" label="Team notifications" items="{{allRead}}"></x-import>
```

## Scripted checks

- The bell's name carries the unread count in words, the count takes the highlight, and zero shows nothing
- The count sits on the bell's own corner, inside the button
- On touch the count still sits on the bell's corner, clear of the top of the larger button
- Enter opens the panel and focus moves in; Escape closes it and focus goes back to the bell
- Opening a notification marks it read: its unread words go, the count drops, and the change is said
- Mark all as read clears the count, says so, and puts focus on the first notification
- A notification that arrives is said politely, once, and the count goes up
- On a phone it opens as a sheet that fills the width, and Escape gives focus back to the bell
- Forced colours keep the count and the unread dots as marked areas
- An unread notification says Unread in visible words, not by the dot, the weight and the colour alone, and a read one does not
- Shown open for a design, it takes no focus, no key and no tab stop
- Line text holds 4.5:1 on the panel, in both themes
- Loading says so once, empty says so, and an error names the system and keeps the last good items
