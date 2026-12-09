# OnboardingChecklist

First-run tasks someone can do in any order, with their progress in words.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | `"Get set up"` | What finishing gets the person, as the card's heading. |
| `description` | `ReactNode` |  | One line under the title. |
| `tasks` | `{ id: string; label: string; description?: string; done?: boolean; href?: string }[]` |  | First-run tasks, done in any order. Each label is the outcome, verb first. |
| `onTask` | `(id: string) => void` |  | Opens a task that has no href. |
| `onDismiss` | `() => void` |  | Called once it is dismissed, which it can be only when every task is done. Remember it, so it stays gone. |
| `progressLabel` | `string` | `"Setup progress"` | Names the progress bar. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title's heading level, so no page skips one. |

## Behaviour

- Not a Stepper: the order is free. Every task is a link or a button, done or not, so a finished one can be revisited, and Tab moves through them in order.
- Each task's name is its outcome and its state: Connect [your bank], Not started. A description is read as its description.
- The progress bar is named for the setup and reads in words: 2 of 5 done.
- Dismiss appears only once every task is done. It takes the checklist off the page and moves focus to what follows it, then the page title, then main, never the page body.

## Layout

- A Card: the title and a line, the progress in words over its bar, then the tasks as rows under hairlines. The inset steps from 24px to 16px when the card is under 360px wide.
- A task's mark is a check in a filled circle when done, an empty ring when not. A done task says Done, in the success colour, and its label quietens; one still to do has a chevron.

## States

- Each task not started or done. In progress, then complete, when the bar turns to success and Dismiss appears. Forced colours keep each mark's ring and check.

## Copy

- Tasks are outcomes, verb first: Connect [your bank], Invite your team. The line under one says why it matters or what it takes.
- The title says what finishing gets the person: Get set up.

## Rules

- First-run tasks only, and five or so at most. A process in order is a Stepper.
- Once dismissed, keep it gone: remember it in onDismiss.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="max-width: 560px;"><x-import component-from-global-scope="Jiffi.OnboardingChecklist" title="Get set up" description="Finish these and you are ready to send your first invoice." tasks="{{tasks}}" on-task="{{openTask}}"></x-import></div>
```

## Scripted checks

- Progress reads in words, and the bar is named for the setup
- Each task is named by its outcome and its state, and a finished one stays open to revisit
- Tab moves through the tasks in order, and Enter opens one
- Once every task is done, Dismiss takes it off the page and focus moves on to what follows
- On a touch screen every task is 44px tall at least, and Dismiss is 40px
- Forced colours keep each mark's ring, and the check on a done task
- Task text holds 4.5:1 on the card, in both themes
- A narrow card steps its inset down to 16px
