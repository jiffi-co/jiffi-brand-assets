# StatusLine

The answer's one live region: what the work is doing, in the catalogue's words, with Stop while it runs and one Try again after a failure.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `state` | `"idle" \| "working" \| "waiting" \| "done" \| "stopped" \| "failed"` | `"idle"` | What the work is doing. idle shows nothing and says nothing: the line waits, empty, for the first change. |
| `step` | `number` |  | The step in hand, counting from 1. |
| `steps` | `number` |  | How many steps the work has. |
| `label` | `ReactNode` |  | The step in hand, in the person's words: "checking the totals". Anything that is not text is read as its words. |
| `reason` | `ReactNode` |  | On failure, what went wrong, naming the system: "Couldn't reach [accounting system]." |
| `message` | `ReactNode` |  | Words in place of the ones the state and the step make, for work the table does not cover: "Writing the answer". |
| `summary` | `ReactNode` |  | Said after "Answer ready" when the work finishes. AIAnswer passes its status and its first sentence. |
| `showWords` | `boolean` | `true` | false when the words already show nearby (a steps log, a Thinking line): the line still says them, and shows only its timer and buttons. |
| `onStop` | `() => void` |  | Shows Stop while the work runs. With the words shown, focus then moves to the "Stopped at step N of M" line. |
| `stopLabel` | `string` | `"Stop"` | Stop's label. |
| `onRetry` | `() => void` |  | Shows one Try again after a failure. The same failure after it is said again. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |
| `size` | `"sm" \| "md"` | `"sm"` | The buttons' size: sm on a line of its own, md in an answer's footer beside its other buttons. |

## What the line says

| Moment | The line says |
| --- | --- |
| Work starts | Working. Step 1 of 3: finding the invoices |
| A step changes | Step 2 of 3: checking the totals |
| A proposal waits | Waiting for your approval |
| Done | Answer ready, then the summary |
| Stopped | Stopped at step 2 of 3 |
| Failed | Step 2 of 3, checking the totals, failed. Couldn't reach [system]. |
| The same failure after Try again | The same words, said again |
| A finished answer loads | Nothing |

## Behaviour

- One role="status" element, polite and atomic, in the page from the start and empty until something changes. It speaks only on a change, never as the clock ticks.
- To say the same words again it clears the line, then writes them a moment later, so a repeat registers. Several changes inside that moment are said once, with the last words.
- The line empties itself once spoken, so spoken words never stay behind in the accessibility tree.
- The visible words sit outside the region as plain text, so a finished answer that loads shows its state and says nothing.
- Stop moves focus to the "Stopped at step N of M" line, which takes tabindex -1. Try again moves it to the line as it names the step being retried. The region itself never takes focus.
- Numbers go in as words (step 2 of 3), and a label that is not plain text is read as its words.

## Layout

- The spinner or the state's icon, the words, the timer, then Stop or Try again. A long failure wraps, and the button follows it.

## States

- Idle, working, waiting for approval, done, stopped and failed. Under reduced motion the spinner slows to 2.4 seconds a turn and the timer keeps counting.

## Copy

- The catalogue's words, exactly: see What the line says. Name the system that failed, never the system.

## Rules

- One per answer. AIAnswer holds one and shows only its buttons, because its steps log or Thinking line shows the words.
- Stop sits at the end of the line, except in the AskPanel, where it takes the place of Send.
- Spinners, shimmer and timers are hidden from screen readers and never sit inside the region.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 14px 20px; display: flex; flex-direction: column; gap: 14px; width: 100%; box-sizing: border-box;">
<x-import component-from-global-scope="Jiffi.StatusLine" state="working" step="{{two}}" steps="{{three}}" label="checking the totals" on-stop="{{noop}}"></x-import>
<x-import component-from-global-scope="Jiffi.StatusLine" state="waiting"></x-import>
<x-import component-from-global-scope="Jiffi.StatusLine" state="done"></x-import>
<x-import component-from-global-scope="Jiffi.StatusLine" state="stopped" step="{{two}}" steps="{{three}}"></x-import>
<x-import component-from-global-scope="Jiffi.StatusLine" state="failed" step="{{two}}" steps="{{three}}" label="checking the totals" reason="Couldn't reach [accounting system]." on-retry="{{noop}}"></x-import>
</div>
```

## Scripted checks

- The region is in the page from the start, empty, and nothing speaks on load
- Each state shows the catalogue's words
- Stop moves focus to the line, which says where it stopped, once
- Try again names the step being retried, a label that is not text is read as words, and the same failure is said each time
- The line empties itself once spoken
- The spinner and the timer are hidden and sit outside the region
- Under reduced motion the spinner slows to 2.4 seconds and the timer keeps counting
- A state it does not know shows and says nothing, and nothing breaks
- Forced colours keep every state's mark, and the words carry the state
- Stop and Try again are 40px on a touch screen
- The words hold 4.5:1 on what they sit on, in both themes
