# AskPanel

The assistant's docked panel: a thread of answers, the empty state and the composer, beside the page and never in front of it.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | `"Assistant"` | The panel's name: the assistant, or the product's own name for it. It names the panel's region. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title's heading level, so no page skips one. |
| `children` | `ReactNode` |  | The thread, oldest first: AIAnswers, with any AIProposal inside the answer it belongs to. |
| `greeting` | `ReactNode` | `"No questions yet"` | The empty thread's title: "Morning, [Sam]". |
| `suggestions` | `string[]` |  | Up to three questions for an empty thread, as quiet buttons. A viewer sees none that create anything. |
| `onSuggest` | `(suggestion: string) => void` |  | Called with the suggestion the person pressed, to ask it. |
| `onSend` | `(question: string) => void` |  | Called with the question on Enter or Ask. Focus then moves to the new answer. |
| `working` | `boolean` | `false` | An answer is running: Ask becomes Stop. |
| `onStop` | `() => void` |  | Stops the running answer. Focus moves to its "Stopped at step N of M" line. The answers inside show no Stop of their own. |
| `stopLabel` | `string` | `"Stop"` | Stop's label. |
| `sendLabel` | `string` | `"Ask"` | The composer's button. Ask, as AskBar says it: Send is for what a person sends out. |
| `composerLabel` | `string` | `"Ask the assistant"` | What the composer is for: its accessible name. |
| `placeholder` | `string` |  | An example question, never an instruction. |
| `onClose` | `() => void` |  | Shows a close button and lets Escape close the panel. Focus goes back to what opened it. |
| `closeLabel` | `string` | `"Close the assistant"` | The close button's name. |
| `autoFocus` | `boolean` | `false` | Moves focus to the composer when it opens, for a panel a person just opened. Leave it off for a panel open when the page loads. |

## Behaviour

- Docked, not modal: a complementary region named by its title, beside the page. It traps nothing and hides nothing, so people keep working in the page behind it, and Tab moves on from it into the page.
- Enter asks and Shift+Enter adds a line. After Ask or a suggestion, focus moves to the new answer's question. The thread is not a live region: each answer has its own status line.
- While an answer runs, Ask becomes Stop, and Stop moves focus to that answer's "Stopped at step N of M" line. While a proposal waits in the thread, Ask drops to secondary, so the proposal's action is the only primary.
- Close, or Escape inside the panel, closes it at once and returns focus to what opened it, then the page title, then main. It remembers what had focus as it mounts, so mount it when it opens.
- The composer comes after the thread in the tab order, so it is the next stop after the newest answer's own controls.

## Layout

- The title bar, the thread (scrolling, newest last) and the composer at the foot. It fills the height it is given and takes its width from the page beside it.

## States

- Empty, with a greeting and up to three suggestions. Replying, with Stop in place of Ask. Waiting on a proposal, with Ask secondary. Done, stopped and failed come from the answers.

## Copy

- The greeting is short and in the brand's voice. Suggestions are things the person can do, in their words. The placeholder is an example question, never an instruction.

## Rules

- No model picker, no tabs of tools, no agent desktop.
- A viewer sees no suggestion that creates anything.
- On a phone the same panel fills the screen; on a wide screen it docks beside the page.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="height: 600px; border: 1px solid var(--line); overflow: hidden; background: var(--canvas); box-sizing: border-box; display: flex;">
<div style="flex: 1; min-width: 0; padding: 28px 32px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
<p class="type-heading-lg" style="margin: 0; color: var(--text-strong);">[Invoices]</p>
<p class="type-body" style="margin: 0; max-width: 30em; color: var(--text-muted);">[12] invoices are overdue. Ask the assistant to check them or draft the reminders.</p>
<x-import component-from-global-scope="Jiffi.Button" icon="Sparkles" on-click="{{openPanel}}">Ask the assistant</x-import>
</div>
<sc-if value="{{panelOpen}}">
<x-import component-from-global-scope="Jiffi.AskPanel" style="display: block; width: 400px; height: 100%; flex-shrink: 0;" auto-focus="{{reopened}}" placeholder="Which client owes the most?" on-close="{{closePanel}}" on-send="{{send}}">
<x-import component-from-global-scope="Jiffi.AIAnswer" question="Which invoices are overdue?" status="Answered" sources="{{firstSources}}" caveat="Check [the March payments] first.">[3] invoices are overdue, worth [$4,280] in total. The oldest, [Invoice 1042] for [Northside Plumbing], is [18] days late.</x-import>
<sc-for list="{{asked}}" as="a">
<x-import component-from-global-scope="Jiffi.AIAnswer" question="{{a.question}}" thinking="{{a.thinking}}" status="Answered" sources="{{a.sources}}" caveat="{{a.caveat}}">{{a.text}}</x-import>
</sc-for>
</x-import>
</sc-if>
</div>
```

## Scripted checks

- Docked, not modal: a named complementary region that traps nothing, so Tab moves on into the page
- Enter sends and Shift+Enter adds a line, and focus moves to the new answer
- While an answer runs, Ask becomes Stop, and Stop moves focus to that answer's steps line
- While a proposal waits in the thread, Ask drops to secondary
- Escape and Close shut it at once and send focus back to what opened it
- An empty thread greets the person and offers up to three suggestions, as quiet buttons
- The composer comes after the thread in the tab order
- Ask, Stop and the suggestions are at least 40px on a touch screen
- Its title and placeholder hold their contrast, in both themes
