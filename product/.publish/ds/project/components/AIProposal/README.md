# AIProposal

The assistant asks before it acts, and nothing happens until a person presses the button.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | A question with the thing and the count: "Send reminders for 2 invoices?" It is the card's heading and names it. |
| `question` | `ReactNode` |  | What the person asked, in their own words, when the proposal stands apart from the answer it came from. It shows under the title as "You asked: [question]", so it is never the assistant's question: that is the title. |
| `children` | `ReactNode` |  | Why the assistant proposes it, with a Source on every figure. |
| `items` | `AIProposalItem[]` |  | Every record it will touch: { title, meta, badge }. Five show; the rest are counted in the note. |
| `note` | `ReactNode` | `"Nothing happens until you press [confirmLabel]."` | The line under the records while it asks. |
| `danger` | `boolean` | `false` | It deletes, or does something that cannot be undone: the action takes the danger style. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The title's heading level, so no page skips one. 4 inside an answer. |
| `confirmLabel` | `string` | `"Approve"` | The verb and the count: "Send 2 reminders". The only primary on screen while it waits. |
| `onConfirm` | `() => void` |  | Approves the action. |
| `onEdit` | `() => void` |  | Shows Edit, which opens the draft. Without it there is no Edit, on a board too: a board that draws Edit passes a handler from its logic. |
| `editLabel` | `string` | `"Edit"` | Edit's label. |
| `onDismiss` | `() => void` |  | Shows Not now. Without it there is no Not now, on a board too. It can be undone with onUndo. |
| `dismissLabel` | `string` | `"Not now"` | Not now's label. |
| `onRetry` | `() => void` |  | One Try again after a failure, a secondary button. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |
| `onUndo` | `() => void` |  | Shows Undo after Not now, in the dismissed state only. Done shows no Undo, even with onUndo: an action already taken is undone where the product can reverse it, never from here. |
| `undoLabel` | `string` | `"Undo"` | Undo's label. |
| `rule` | `ReactNode` |  | The rule behind the action, in plain words, shown before anyone saves it: "When an invoice is [14] days overdue, send a reminder." |
| `onApproveRule` | `() => void` |  | Shows Approve as a rule, a secondary button: the assistant can then act on that rule, and a RuleLine marks what it changed. |
| `ruleLabel` | `string` | `"Approve as a rule"` | Its label. |
| `state` | `"asking" \| "working" \| "done" \| "failed" \| "dismissed"` | `"asking"` | Shown as Needs you, In progress, Done, Failed and Not done: fixed words, which the written system's status table carries. Set it to show any state in place, for a design. |
| `result` | `ReactNode` |  | What happened, naming the system: "Sent 2 reminders by [email system]." While it works, the work: "Sending 2 reminders…". |

## States

| state | Badge | What shows |
| --- | --- | --- |
| asking | Needs you | The records, the note and the buttons, with the assistant's colour round the card |
| working | In progress | The work, named, in place of the buttons |
| done | Done | What happened, naming the system |
| failed | Failed | What failed, with Not now, Edit and Try again |
| dismissed | Not done | Nothing has changed, with Undo |

## Behaviour

- A region named by its title, a heading at headingLevel. While it waits, the assistant's colour runs round the card as well as the Needs you badge.
- Once pressed, the buttons make way for the outcome, which takes focus and is read there. After Undo, the question takes focus. A change nobody pressed for, such as the work finishing, is said once by a polite line. Focus never falls to the page body, and someone who moved on before the proposal heard back is left where they went.
- A second press within a second, before the state moves on, is ignored, so a double press never acts twice. Set state to working at once for anything slower.
- The buttons run in reading order: Not now, Edit, then the action. Not now, Edit and Try again are described by the question, so a screen reader knows what they act on.
- A failure keeps Not now, Edit and Try again, and Not now can be undone.
- Not now, Edit and Try again show only with onDismiss, onEdit and onRetry, and Undo only with onUndo after Not now. A board draws them by passing handlers from its logic.
- Undo belongs to Not now. The done state shows what happened and no Undo, even with onUndo: undoing an action already taken is the product's own, where it can be reversed.

## Layout

- The title and its badge, why, the records, the note, then the buttons, right-aligned. Under 480px of card the buttons stack in reading order, full width.

## States

- Asking, working, done, failed and dismissed. In forced colours the outcome shows no outline until it has keyboard focus.

## Copy

- It brings its own status words: Needs you, In progress, Done, Failed and Not done. The written system's status table adopts all five with these meanings, rather than another word for the same state.
- question shows as "You asked: [question]": the person's own words, never the assistant's question, which is the title.
- The title is a question with the thing and the count. The action repeats the verb and the count, and the note says nothing happens until the person presses it. After Not now: "Nothing has changed."
- While it runs, it names the work. Afterwards it says what happened, naming the system.

## Rules

- Use it whenever the assistant would send, pay, approve, change another system or delete.
- One proposal waits at a time, and its action is the only primary on screen while it waits.
- List every record it will touch, five at most, with "And 12 more." in the note. Try again after a failure is a secondary button.
- A person approves each action, or the rule behind it. A rule shows in plain words before it is saved.

## Review

- A failed proposal was a dead end, and Not now focused an empty status (round 6).
- The outcome showed an outline at rest in forced colours (round 6b).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; width: 100%; align-items: start;" data-approvals="{{approvals}}">
<x-import component-from-global-scope="Jiffi.AIProposal" title="Send reminders for 2 invoices?" items="{{two}}" confirm-label="Send 2 reminders" state="{{approveState}}" result="{{approveResult}}" on-confirm="{{approve}}" on-edit="{{noop}}" on-dismiss="{{noop}}">Both are more than 14 days overdue, and neither client has had a reminder this month.</x-import>
<x-import component-from-global-scope="Jiffi.AIProposal" title="Send reminders for 2 invoices?" items="{{two}}" confirm-label="Send 2 reminders" state="{{dismissState}}" on-confirm="{{noop}}" on-edit="{{noop}}" on-dismiss="{{dismiss}}" on-undo="{{undo}}">Both are more than 14 days overdue, and neither client has had a reminder this month.</x-import>
</div>
```

## Scripted checks

- The buttons run Not now, Edit, then the action, and the quiet ones are described by the question
- While it waits, its action is the only primary, and the assistant's colour runs round the card with Needs you
- Approve: the buttons make way for the outcome, which takes focus, and the finish is said once
- One press acts once: a second press before the proposal hears back is ignored
- Someone who moves on before the proposal hears back is left where they went, and the outcome is said
- Not now: focus lands on an outcome that says nothing has changed, and Undo brings the question back
- A failed proposal is never a dead end: Not now, Edit and a secondary Try again, which keeps focus
- Five records at most, the rest counted in the note, and the rule shown in plain words
- Danger puts the action in the danger style, and nothing else is primary
- Each state says so in words
- Forced colours: the outcome draws no outline at rest
- Its buttons are 44px on a touch screen
- Its words hold 4.5:1 on the card, in both themes
