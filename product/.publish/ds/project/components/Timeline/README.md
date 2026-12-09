# Timeline

What happened to a record, newest first, with an icon by kind and a time.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `{ text: ReactNode; time: string; icon?: IconName; tone?: TimelineTone }[]` |  | Newest first. Each names who did what. |
| `loading` | `boolean` | `false` | Three skeleton rows, with Loading activity for screen readers. |
| `empty` | `ReactNode` | `"No activity yet"` | What shows when nothing has happened. |
| `error` | `ReactNode` |  | The history could not load: name the system that failed. Items given stay, as the last good copy. |

## Tones

| Tone | Use |
| --- | --- |
| neutral | Most events: created, edited, commented. The default |
| success | Approved, paid, sent |
| warning | Due soon, changed after approval |
| danger | Failed, rejected |
| info | Synced, scheduled |
| ai | Anything the assistant did, so people can tell it apart |

## Behaviour

- An ordered list in reading order, newest first: a screen reader hears each event, then its time. Icons are decoration.

## States

- Loading shows three skeleton rows and says Loading activity to screen readers. Empty says so in words.
- Error names the system that failed and keeps any items given, as the last good copy.

## Copy

- Each line names who did what: "[Name] approved 14 [records]". Times as people read them: "Today, 9:41 am".

## Rules

- The assistant's actions take the ai tone, and the words still name the assistant, so the tone is never the only clue.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="rounded-md border border-line bg-surface p-5 max-w-xl"><x-import component-from-global-scope="Jiffi.Timeline" items="{{history}}"></x-import></div>
```

## Scripted checks

- It reads in order for a screen reader: each event, then its time
- The assistant's events take the ai tone
- Loading and empty say so in words
- An error names the system and keeps the last good items
