# SampleBadge

Marks a screen or card that shows sample data, beside the page title, until the real connection is live.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md"` | `"md"` | 24px beside a page title; 20px on a card. |
| `children` | `ReactNode` | `"Sample data"` | The words, when the product's own differ. |

## Behaviour

- Read as its words, "Sample data", right after the title it sits beside.

## States

- Dashed and muted, so it never reads as a record's status. Forced colours keep the dashed edge.

## Rules

- It covers every figure on the screen. Invented names on that screen go in [brackets], so nobody takes them for real ones.
- It stays until the real connection is live, then goes, with nothing in its place.
- One per screen, beside the page title, or one per card when only some cards are samples.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: flex; align-items: center; gap: 12px;"><span style="font-family: var(--font-display); font-size: 26px; line-height: 32px; color: var(--text-strong);">Revenue</span><x-import component-from-global-scope="Jiffi.SampleBadge"></x-import></div>
```

## Scripted checks

- It reads as its words and is dashed, so it never passes for a status
- Its words hold 4.5:1 on any ground, a brand-coloured field included, in both themes
- Forced colours keep the dashed edge
