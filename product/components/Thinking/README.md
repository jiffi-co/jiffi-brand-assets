# Thinking

The assistant's working line: a small spinner, then what it is doing, in the same shape as the AISteps summary line.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `ReactNode` | `"Thinking…"` | The work, named: "Reading [12] invoices…". Thinking… only until the work is known. |
| `live` | `boolean` | `true` | A polite status, so each new line is read out. false inside something with a status line of its own, as AIAnswer and AIProposal have. |

## Behaviour

- role="status" by default: each new line of work is read out when the reader is free. The line it arrives with is not.
- With live false it says nothing, so the answer or proposal around it speaks once for both.
- The spinner is decoration; the words carry the status.

## Layout

- A 16px spinner in the assistant's colour, then the work in muted body text. A long line wraps under itself, with the spinner on the first line.

## Copy

- Name the work: "Reading [12] invoices…", "Comparing [March] with [February]…". The ellipsis only while the work is running.
- Never Thinking… on its own once the work is known, and never a model's name, a prompt or a tool call.

## Rules

- No pulsing dots: the words carry the status, and the spinner is the only thing that moves.
- Work of more than one step is a steps log (AISteps), folded to this line once it has answered.

## Accepted

- Under reduced motion the spinner slows to 2.4 seconds a turn instead of stopping, so the line never looks hung.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Thinking">Reading [12] invoices…</x-import>
<x-import component-from-global-scope="Jiffi.Thinking">Comparing [March] with [February]…</x-import>
```

## Scripted checks

- A polite status by default, and silent inside a line that has a status of its own
- It names the work, and says Thinking… only before the work is known
- The spinner is the only moving part, and slows under reduced motion instead of stopping
- With motion welcome the spinner turns once a second, and nothing pulses
- The words hold 4.5:1 and the spinner 3:1 on what they sit on, in both themes
