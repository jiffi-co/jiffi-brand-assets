# LoadingState

An area waiting on another system for more than a second: what is happening, an indeterminate bar, and the character working when there is one.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `"Loading"` | What is happening, naming the system: "Pulling this week's [jobs] from [booking system]". "Loading" is a fallback, not copy. |
| `children` | `ReactNode` |  | A second line. |
| `picture` | `string \| ReactNode` |  | The brand's character at work: its file, or an element. Decorative. |
| `usually` | `ReactNode` |  | How long it usually takes, shown and said once the wait passes ten seconds: "This usually takes about [2] minutes." |
| `actions` | `ReactNode \| FeedbackAction[]` |  | A way to leave, shown once the wait passes ten seconds: Run in background, Cancel. |
| `slow` | `boolean` | `false` | Shows the over-ten-seconds form at once, for a design or a wait known to be long. |

## Timing

| Waited | What shows | What a screen reader hears |
| --- | --- | --- |
| Under a second | Nothing | Nothing |
| From a second | The bar, the title and the second line, fading in | The title and the second line, once |
| Over ten seconds | How long it usually takes, and the way to leave | How long it usually takes |

## Behaviour

- A polite live region that starts empty and fills at one second, so the line is read out without speaking for a load that finished sooner.
- The bar, the picture and the visible words are hidden from screen readers; the status says the words once.

## Layout

- Centred in the area it waits in: the picture, a 192px bar, the title, the second line, then the way to leave.

## States

- Waiting, from one second. Long, from ten seconds or at once with slow.

## Copy

- Name the system and the work: "Pulling this week's [jobs] from [booking system]".
- Over ten seconds, say how long it usually takes: "This usually takes about [2] minutes. It carries on if you leave this page."

## Rules

- Under a second, show nothing.
- Content arriving in place takes a Skeleton in its shape instead.
- Over ten seconds, say how long it usually takes and let people leave. A long job can run in the background.

## Review

- Reduced motion missed the loops people watch while waiting (round 1).

## Accepted

- Under reduced motion the bar slows to 2.4 seconds a pass instead of stopping. A bar standing still looks like a hang, and the words carry the state.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md);">
<x-import component-from-global-scope="Jiffi.LoadingState" title="Pulling this week's [jobs] from [booking system]" usually="This usually takes about [30] seconds. It carries on if you leave this page." actions="{{runInBackground}}">Your rosters stay as they are until it finishes.</x-import>
</div>
```

## Scripted checks

- Under a second it shows and says nothing; at a second it names the work, once
- Over ten seconds it says how long it usually takes and offers a way to leave
- The slow form shows at once on request, for a design
- The bar slows right down under reduced motion and never stops
- With motion welcome, the bar takes 1.4 seconds a pass
- The bar and the visible words are hidden from screen readers, and the status says the words once
- The words hold their contrast on the area they wait in, in both themes
