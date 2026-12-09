# Stepper

Progress through a short setup: finished steps take a check, the current step a ring.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `steps` | `Array<string \| { label: string; description?: string; href?: string }>` |  | Five steps at most, each named by its outcome. An href revisits a finished step by its address. |
| `current` | `number` | `0` | The current step, counted from 0. The number of steps means every step is finished. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | horizontal stacks under 640px of its own width. vertical always stacks. |
| `label` | `string` |  | Names the list for screen readers (Setup progress). |
| `onStepClick` | `(index: number) => void` |  | Revisits a finished step. Without it, or a step's href, finished steps are not pressable. |

## Step states

| State | Looks like | Screen readers hear |
| --- | --- | --- |
| Finished | A filled circle with a check, a line in the primary colour after it | [Label], Completed |
| Current | A ring in the primary colour round the step's number, the label in the strong text colour | [Label], Current step |
| Not started | A hairline circle round the number, the label muted | [Label], Not started |

## Behaviour

- An ordered list. Each label is read with its state: Completed, Current step or Not started. The current step carries aria-current=step.
- A finished step is a button (or a link, with href) when it can be revisited. Enter or a press revisits it, and focus stays on that step once it becomes current.
- The numbers and the check are decoration: the list gives the position, the words give the state.

## Layout

- horizontal puts the steps in a row with a line between them, and stacks them under 640px of its own width, never the window's.
- Stacked, the line runs down from each circle to the next. Long labels wrap; nothing is cut short.

## States

- In forced colours the circles and lines are borders, so they stay, and the current ring takes Highlight.

## Rules

- Five steps at most, one decision each. Each label is the outcome (Connect [source]).
- Finished steps can be revisited. Steps not started cannot be jumped to; a safe step is skipped from inside it.

## Review

- Targets came in short across the rounds (section 2.5): revisitable steps are measured, 24px on a desktop and 40px on touch.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div data-current="{{setupStep}}" style="display: contents;"><x-import component-from-global-scope="Jiffi.Stepper" label="Setup progress" steps="{{setup}}" current="{{setupStep}}" on-step-click="{{goToStep}}"></x-import></div>
```

## Scripted checks

- Each label is read with its state
- The current step carries aria-current=step
- Finished steps take a check, the current step a ring, in both themes
- A finished step is revisited from the keyboard, and focus stays on it
- A finished step with an address is a link, named with its state and described by its description
- In a row from 640px, stacked below it
- Revisitable steps are at least 24px tall, and 40px on touch
- Revisitable steps are at least 24px tall on a desktop
- Focus shows the system's outline in the focus colour, in both themes
- In forced colours the ring and the lines stay, drawn as borders
- When every step is finished, every label says Completed
