# RuleLine

Shows which approved rule acted, wherever it acted: on the item it changed, in that item's history, and in the steps log.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `rule` | `string` |  | The rule's name, as people approved it. It links to the rule. |
| `href` | `string` |  | The rule view. |
| `approvedBy` | `string` |  | Who approved the rule. |
| `approvedOn` | `string` |  | When, as people read it: "[3 March]". |
| `state` | `"acted" \| "failed" \| "changed" \| "paused"` | `"acted"` | acted; failed, which names the step and the system; or changed or paused since, where the line stays and says so. |
| `step` | `ReactNode` |  | On failure, the step that failed: "sending the reminder". |
| `reason` | `ReactNode` |  | On failure, what went wrong, naming the system: "Couldn't reach [email system]." |
| `onRetry` | `() => void` |  | One Try again after a failure. Focus stays on the line. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |

## Behaviour

- A plain line with one link, the rule's name, which opens the rule view: "Done by the rule “[rule name]”, approved by [name] on [date]." The link is its one Tab stop, with Try again when it fails.
- A failure names the step and the system and offers one Try again. It is a status message when it happens, through a StatusLine, never on load. Try again keeps focus on the line.
- A rule changed or paused since keeps its line and says so in words.

## Layout

- One line in the meta style, wrapping under its icon. Try again sits after it and wraps under it on a narrow item.

## States

- Acted, failed, changed since and paused since.

## Copy

- Exactly: Done by the rule “[rule name]”, approved by [name] on [date]. A failure: The rule “[rule name]” failed at [step]. Couldn't reach [system].

## Rules

- Wherever an approved rule acted: on the item it changed, in that item's history, and in the steps log when the rule ran steps.
- A rule acts only after a person approves it. Nothing a rule does is unmarked.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 16px 20px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; max-width: 560px;">
<p class="type-label" style="margin: 0; color: var(--text-strong);">Reminder sent to [Northside Plumbing] for [Invoice 1042]</p>
<x-import component-from-global-scope="Jiffi.RuleLine" rule="[Chase overdue invoices]" href="#rule-chase" approved-by="[Sam Lee]" approved-on="[3 March]" ></x-import>
</div>
```

## Scripted checks

- It says which rule acted, who approved it and when, and its one link is the rule
- A rule changed or paused since keeps its line and says so in words
- A failure names the step and the system with one Try again, and is said when it happens, never on load
- In the steps log, the line sits on the step the rule ran
- Its words and its link hold 4.5:1, in both themes
