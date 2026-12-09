# AISteps

What the assistant is doing, step by step, and how each step went: open while it works, folded to one line once it has finished.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `steps` | `AIStep[]` |  | The steps in order: { label, status, detail }. status is done, running, waiting (not started yet), failed, skipped, or approval (the step that would act, waiting for a person). |
| `title` | `ReactNode` |  | The folded line once the run has finished: "Checked [12] invoices in [accounting system]". It never hides a failure or a stop. |
| `defaultOpen` | `boolean` |  | Open at first. By default it is open while it works and folded once it has finished. |
| `onRetry` | `() => void` |  | Shows Try again on the failed step. Focus then moves to that step. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |
| `stopped` | `boolean` | `false` | The person stopped the run: the steps say where. |
| `announceEnd` | `boolean` | `true` | true says the start, a failure, a stop and the end. false inside something with a status line of its own (AIAnswer), which says them instead. |

## What each step says

| Status | The step says | Icon |
| --- | --- | --- |
| done | Done | CircleCheck |
| running | Running, or Stopped once the person stops the run | A spinner, or a square |
| waiting | Not started, or Not run once the person stops the run | CircleDashed |
| failed | Failed, with what failed and one Try again | CircleAlert |
| skipped | Skipped | ChevronsRight |
| approval | Waiting for your approval, while the proposal card waits | CircleDot |

## Behaviour

- The summary line is a button that shows or hides the steps, with aria-expanded. While it runs it reads "Working, step 2 of 4", and the list names the step in hand.
- A failure reads "Failed at step 2 of 3" and a stop "Stopped at step 2 of 3". The title shows only once the run has finished, and never hides a failure or a stop. An empty run reads "Working", never "step 0 of 0".
- It folds itself when the run finishes, unless the person has opened or closed it. Folded steps are not rendered, so they leave the tab order; when the list folds with a step in focus, focus moves to the summary line.
- Each step says its state in words, and a label that is not plain text is read as its words. The start, a failure, a stop and the end are announced politely, never every step.
- Try again moves focus to the step being retried, which stays in the list as it runs again.

## Layout

- The summary line, then an ordered list joined by a thin rule. Each step's state sits at the end of its line, and its detail under it. The summary line and every step are 44px on a touch screen.

## States

- Working open, working folded, waiting for approval, failed, stopped, finished and empty.
- One spinner at a time: the summary spins only while the list is folded. Under reduced motion it slows to 2.4 seconds a turn.

## Copy

- Name each step by what it does, in the person's words, and the step in hand as it happens: "Comparing [records] with [source]".
- detail says where a figure came from and when, or what failed and in which system. Never a model's name, a prompt or a tool call.

## Rules

- Work of more than one step. One step of work is a Thinking line.
- A failed step offers Try again and leaves the steps after it not started. Inside an AIAnswer the answer's footer holds the one Try again instead.
- On its own, for a long job, it sits in a Card titled with the job's name.

## Review

- Two spinners ran at once (round 6).
- The steps line was 36px on touch (round 6).
- A step label that was not plain text was read out as "[object Object]" (round 6).
- A step title could hide a failure (round 6b).
- An empty run read "Working, step 0 of 0" (round 6c).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; width: 100%; align-items: start;">
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 16px 20px; box-sizing: border-box;"><x-import component-from-global-scope="Jiffi.AISteps" steps="{{working}}" default-open="{{yes}}"></x-import></div>
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 16px 20px; box-sizing: border-box;"><x-import component-from-global-scope="Jiffi.AISteps" steps="{{working}}" default-open="{{no}}"></x-import></div>
</div>
```

## Scripted checks

- One spinner at a time: on the step in hand while open, on the summary while folded
- It reads Working, step 2 of 3, and the list names the step in hand
- The summary is a button that shows and hides the steps with Enter and Space, and folded steps leave the tab order
- Each step says its state in words
- A failure and a stop are never hidden by the title
- An empty run reads Working, never step 0 of 0, with nothing to open
- A label that is not plain text is read as its words, never [object Object]
- Try again moves focus to the step being retried, and the start and the end are said once each
- The summary and every step are 44px on a touch screen
- Under reduced motion the spinner slows to 2.4 seconds
- Forced colours keep each step's mark and the thread between them
- The summary, the steps and their details hold 4.5:1, in both themes
