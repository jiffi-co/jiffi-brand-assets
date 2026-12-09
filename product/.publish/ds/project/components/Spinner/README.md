# Spinner

A small inline spinner for a busy button or cell.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `12 \| 14 \| 16 \| 20 \| 24` | `16` | 14 or 16 in a cell or a button; 20 or 24 beside a heading. |
| `label` | `string \| null` | `"Loading"` | What a screen reader hears. null when the words beside it already say what is happening. |

## Behaviour

- With a label it is a polite status holding the label; it speaks only if it appears after the page has loaded, never for the state the page loads in.
- With label={null} it is decoration: the words beside it carry the state, and nothing is read twice.

## States

- Reduced motion: it slows right down (2.4s a turn) instead of stopping, because a spinner that stood still would look like a hang.
- Forced colours: it is drawn in the text colour.

## Copy

- The words beside it name the work: "Syncing [Northside Plumbing]…", never "Please wait".

## Rules

- Content that is loading takes a Skeleton. An area waiting on another system takes a LoadingState.
- One spinner at a time in any one place, extending the assistant's rule. A busy button already shows its own.

## Review

- Two spinners ran at once in the assistant (round 6).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Spinner" size="{{s12}}"></x-import>
<x-import component-from-global-scope="Jiffi.Spinner" size="{{s14}}"></x-import>
<x-import component-from-global-scope="Jiffi.Spinner" size="{{s16}}"></x-import>
<x-import component-from-global-scope="Jiffi.Spinner" size="{{s20}}"></x-import>
<x-import component-from-global-scope="Jiffi.Spinner" size="{{s24}}"></x-import>
```

## Scripted checks

- One spinner at a time in any one place, and at most one status there
- A labelled spinner is a polite status; a spinner beside its own words is silent
- Under reduced motion it slows right down instead of stopping
- Forced colours draw it in the text colour
