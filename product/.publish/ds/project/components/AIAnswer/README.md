# AIAnswer

What the assistant made, or is making: who made it, the question, its steps, the answer, its sources, its status and the person's next move.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `question` | `ReactNode` |  | What the person asked, shown in full. It is the answer's heading. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The question's heading level, so no page skips one. |
| `name` | `string` | `"Assistant"` | Who made it: the assistant, or the product's own name for it. |
| `children` | `ReactNode` |  | The answer. Plain text becomes a paragraph capped at the measure. |
| `sources` | `AIAnswerSource[]` |  | Where its figures came from: { label, icon, href }, shown as Source chips once it finishes. Every figure has one. |
| `caveat` | `ReactNode` |  | What to check first: "Check [the March payments] first." "The assistant can be wrong." always follows it. |
| `thinking` | `ReactNode` |  | One step of work, named: "Reading [12] invoices…". Shown as a Thinking line while it works. |
| `steps` | `AIStep[]` |  | More than one step of work: { label, status, detail }, shown as AISteps. |
| `stepsTitle` | `ReactNode` |  | The steps' folded line once they finish. |
| `streaming` | `boolean` | `false` | The answer is still arriving: it ends in a caret, and the status, sources, suggestions and actions wait. |
| `onStop` | `() => void` |  | Shows Stop at the end of the status line while it works. Inside an AskPanel with onStop, Stop is the composer's instead. |
| `stopLabel` | `string` | `"Stop"` | Stop's label. |
| `status` | `"Drafted" \| "Answered" \| "Stopped" \| "Failed"` | `"Drafted"` | Drafted (Use this, Edit and Discard) or Answered (the actions it leads to). Stopped keeps what it found. failed sets Failed for you. |
| `actions` | `ReactNode \| FeedbackAction[]` |  | The person's next move, as Buttons or data, at the default size. Only the newest answer's main action is primary, and none while a proposal waits. |
| `suggestions` | `string[]` |  | Up to three follow-ups in the person's words, each under about 60 characters, as quiet buttons. |
| `onSuggest` | `(suggestion: string) => void` |  | Called with the follow-up the person pressed, to ask it. |
| `failed` | `ReactNode` |  | What failed, naming the system: "Couldn't reach [accounting system]." It reads Failed, drops the caveat and the follow-ups, and offers one Try again. |
| `onRetry` | `() => void` |  | One Try again in the footer after a failure. Focus moves to the step being retried, or the question. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |

## Behaviour

- While it thinks or streams, the status, sources, suggestions and actions wait for the finished answer, and streaming text ends in a caret.
- One polite status line (a StatusLine) says when the work starts, each step, and when it ends: "Answer ready", then the status and the answer's first sentence. Never word by word. An answer that loads finished stays quiet, the same failure twice is heard twice, and the line empties itself once spoken.
- A failure reads Failed, drops the caveat and the follow-ups, and puts one Try again in the footer.
- Stop moves focus to the steps line, which reads "Stopped at step N of M", or to the question. Try again moves it to the step being retried, or the question. Never the page body.
- The question is the heading, at headingLevel. The section is named by it.

## Layout

- No box of its own: answers stack in one column no wider than 880px, newest last, and an AIProposal inside one is the only card.
- The question, who made it, the steps, the answer capped at the measure, its sources, the caveat, then the footer: the status, the actions and the line's Stop or Try again. Follow-ups sit last. The footer wraps on a narrow answer.
- The answer is reading text, so it is body-lg at every width, phones included.

## States

- Thinking, working through steps, streaming, Drafted, Answered, Stopped, Failed, and waiting while a proposal inside it asks.

## Copy

- The caveat says what to check first, then "The assistant can be wrong."
- Follow-ups are what the person might ask next, in their words. They never ask what the answer already said and never read "Tell me more".
- No model names, prompts, tokens or raw tool calls on screen.

## Rules

- The assistant drafts and a person sends. To act on another system, it asks first with an AIProposal.
- A draft is Drafted, with Use this, Edit and Discard. An answer is Answered, with the actions it leads to. With several answers on screen, only the newest one's main action is primary, and while a proposal waits its action is the only primary.
- Every figure has a Source. More than one step of work passes steps, not thinking. Stop keeps what it found.

## Review

- A finished answer was never announced (round 6).
- Try again dropped focus to the page (round 6).
- A failed answer read "Drafted" with an empty body and no retry (round 6).
- Follow-ups looked like the actions, the footer broke apart on phones, and nothing could stop a running answer (round 6).
- The same failure twice was silent, and spoken lines stayed in the accessibility tree (round 6b).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.AIAnswer" question="Which invoices are overdue?" steps="{{checked}}" steps-title="Checked [12] invoices in [accounting system]" sources="{{sources}}" caveat="Check [the March payments] first." status="Answered" actions="{{answeredActions}}" suggestions="{{follow}}" on-suggest="{{noop}}">[3] invoices are overdue, worth [$4,280] in total. The oldest, [Invoice 1042] for [Northside Plumbing], is [18] days late.</x-import>
```

## Scripted checks

- The question is a heading and balances its lines, as every heading does
- Announced once it finishes, never word by word, through a live region there from the start
- Try again keeps focus on something real: the step being retried, then the steps line as they fold
- The same failure twice is heard twice, and the line empties itself once spoken
- The answer reads in body-lg, the reading style, at every width
- An answer that loads finished stays quiet
- Stop keeps what it found, and focus moves to the steps line, which says where it stopped
- Stop on one step of work moves focus to the question
- While it works the status, sources, follow-ups and actions wait, and streaming text ends in a caret
- A failure reads Failed, drops the caveat and follow-ups, names the system and offers one Try again
- A finished answer carries its sources and the standing caveat
- Up to three follow-ups, quiet buttons in a labelled group, apart from the actions
- The question is the heading at its level, and names the answer
- While a proposal waits inside, its action is the only primary on screen
- At a phone's width the footer wraps inside the answer, and nothing runs off its edge
- Footer buttons are 44px, and follow-ups and sources at least 40px, on a touch screen
- Under reduced motion the spinner slows to 2.4 seconds, and nothing else moves
- The streaming caret stays visible in forced colours
- The question, the answer and the caveat hold 4.5:1, in both themes
