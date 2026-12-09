# Badge

One or two words of state on a record, read and never pressed.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `tone` | `BadgeTone` | `"neutral"` | What the state is to the person reading it. See Tones. |
| `dot` | `boolean` | `false` | A small dot in the badge's colour before the word. |
| `icon` | `IconName \| boolean` |  | An icon before the word: a name, or true for the tone's own icon. |
| `size` | `"sm" \| "md"` | `"md"` | 20 or 24px tall. sm in tables and dense rows. |
| `count` | `number` |  | A count, shown as a figure (compact from 10,000) and read with countLabel. |
| `countLabel` | `string` |  | What a screen reader hears after the count: "need you" makes 3 read as "3 need you". |
| `children` | `ReactNode` |  | One or two words, in sentence case, with no full stop. |

## Tones

| Tone | Means | Words |
| --- | --- | --- |
| success | Finished well, or going to plan | Approved, Paid, Sent, Live, Connected, On track |
| warning | Heads up | Due soon, Stale, Near limit, Behind |
| danger | Something is wrong | Failed, Overdue, Blocked, Disconnected, Sync failed |
| info | Happening now | In progress, Syncing, Scheduled |
| ai | Made by the assistant | Drafted, Answered, Suggested |
| highlight | Waiting on the reader, or new since the last visit. Solid, never tinted | Needs you |
| neutral | Out of play, or waiting on someone else | Archived, Draft, Paused, Snoozed, Waiting on [client] |

## Behaviour

- Read, not pressed: no focus, no hover, and never the pressable shape. Its corners are the small radius.
- A count is read as words. count={3} with countLabel="need you" shows 3 and reads "3 need you".
- A label cut short shows in full on hover, on keyboard focus and on a long press. Only a cut badge takes focus, and its full text is read once.

## States

- Seven tones, each with a dot, an icon or neither. Two sizes. A count. A label cut short.
- Forced colours: the tint goes, the edge and the word stay, the dot is drawn in the text colour, and highlight becomes a marked area.

## Copy

- The word comes from the written system's status words, and a state has the same word in every product.
- Draft in neutral is the person's unfinished work. Drafted in ai, with its icon, is the assistant's.

## Rules

- The word carries the meaning. Tone, dot and icon only add to it, so status never rides on colour alone.
- Sentence case, one or two words, no full stop.
- A category someone assigned is a Tag, never a Badge.

## Review

- Badge and Tag looked alike (round 1). A badge is tinted in its tone; a tag is outlined, on the surface, with a category dot.
- The highlight and the warning shared a colour, so "needs you" blurred with "heads up" (round 1). Highlight is solid; warning is a tint.
- One state had five names at two severities (round 3). Each word belongs to one tone.
- A badge cut by a narrow grid column hung its board (React error 185, a proof run): the tooltip wrapped round it widened the column, so it fitted, unwrapped and was cut again. The wrapper now sizes as the badge does.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Badge" tone="success">Paid</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="warning">Due soon</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="danger">Overdue</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="info">Syncing</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="ai">Drafted</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="highlight">Needs you</x-import>
<x-import component-from-global-scope="Jiffi.Badge" tone="neutral">Archived</x-import>
```

## Scripted checks

- Every badge carries a word, so status never rides on colour alone
- Highlight is solid and warning is a tint, so needs you never blurs with heads up, in both themes (2:1 apart or plainly different in colour)
- Every badge's word holds 4.5:1 against its fill, in both themes
- Each status word belongs to one tone
- A badge is tinted and a tag is outlined with a category dot, so the two never look alike
- A count is read as words, and the bare figure is hidden from screen readers
- A label cut short shows in full on keyboard focus, is read once, and Escape hides it
- A badge squeezed by its row is cut and settles, wrapped in its tooltip
- Forced colours keep the edge, the dot and the marked highlight
