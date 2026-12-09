# Spacer

A flexible gap inside a Toolbar that pushes what follows to the far end.

## Props

None.

## Behaviour

- Hidden from screen readers and never focusable: it is space, not content.

## Layout

- It takes whatever room the row has left, so everything after it sits at the far end.
- When the row wraps, it fills what is left of its own line and never pushes a control past the edge. In a footer aligned to the end, the primary lands under Cancel at the right edge.

## Rules

- One per row. In a Toolbar it sits after the filter chips, before the view switcher and secondary actions.
- It also works in a ButtonGroup: a destructive action on the left, Cancel and the primary on the right.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Toolbar" label="[Report] controls">
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n8}}">This month</x-import>
<x-import component-from-global-scope="Jiffi.FilterChip" count="{{n23}}">Last month</x-import>
<x-import component-from-global-scope="Jiffi.Spacer"></x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="ghost" size="sm" icon="Download">Export</x-import>
</x-import>
```

## Scripted checks

- What follows the Spacer sits at the far end of the toolbar
- In a button row it pushes Cancel and the primary to the right, Archive staying left
- Hidden from screen readers and never focusable
- In a narrow space the row wraps, nothing is pushed past the edge, and the primary stays right
