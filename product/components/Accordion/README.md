# Accordion

Sections that open and close in place: help, frequently asked questions, long settings.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `{ id: string; title: string; content: ReactNode }[]` |  | The sections, as data. A string's content becomes a paragraph capped at the measure. |
| `defaultOpen` | `string[]` |  | The ids of the sections open at first. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Each section header's heading level, so no page skips one. |

## Behaviour

- Each header is a button with aria-expanded inside a heading, and controls a region named by it.
- Enter or Space opens and closes a section. Down and Up move between headers, Home and End go to the first and last.
- Opening one section leaves the others as they were.

## Layout

- Headers are at least 48px tall on every screen and wrap long titles. They sit a full type step above the content, which is set at the reading size and capped at the measure.

## States

- Closed and open. Reduced motion: a section appears and goes at once, and the chevron flips without turning.
- Forced colours: focus is the system outline.

## Copy

- A header is the question people ask, or a noun phrase for settings. The content answers it in a sentence or two.

## Rules

- For content people scan for one answer. Content everyone needs stays open on the page.
- Moving between views is Tabs; steps in order are a Stepper.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Accordion" items="{{faq}}" default-open="{{first}}"></x-import>
```

## Scripted checks

- Each header is a button with aria-expanded inside a heading at the given level
- Enter and Space open and close a section, and opening one leaves the others as they were
- Down and Up move between headers, and Home and End go to the ends
- Under reduced motion a section opens at once
- Headers are at least 48px tall, on a touch screen too
- Focus shows the system's outline, in both themes
- Forced colours keep the focus outline, and no header wears one at rest
