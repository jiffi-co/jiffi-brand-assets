# ButtonGroup

Related buttons with an 8px gap, wrapping on narrow screens.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | Names the group for screen readers ([Invoice] actions). Without one it is a plain row and nothing is announced. |
| `align` | `"start" \| "end"` | `"start"` | end for a footer: the primary at the right edge, and wrapped rows aligned under it. |
| `children` | `ReactNode` |  | The Buttons, in order: secondary first, the primary last, Cancel immediately left of it. |

## Behaviour

- Tab moves through the buttons in reading order, which is the order they are written in.
- With a label it is a group named by it; without one it adds nothing for screen readers.

## Layout

- Wraps by its own width, never the window: when the buttons do not fit, the last ones move to a new row, 8px below.
- It never inspects its children, so the canvas's wrapper round each Button changes nothing.

## Rules

- Secondary first, the primary last, and Cancel immediately left of the primary.
- One primary per view. A destructive action that can be undone stays a normal button.
- A Spacer inside the group pushes what follows to the far end, such as Archive on the left and Save on the right.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.ButtonGroup" label="[Invoice 1042] actions" align="end">
<x-import component-from-global-scope="Jiffi.Button">Save draft</x-import>
<x-import component-from-global-scope="Jiffi.Button">Cancel</x-import>
<x-import component-from-global-scope="Jiffi.Button" variant="primary" icon="Send">Send invoice</x-import>
</x-import>
```

## Scripted checks

- Buttons sit 8px apart
- Aligned to the end, the primary sits at the right edge
- Aligned to the end in a flex row, the primary sits at the row's right edge
- In a narrow space it wraps instead of overflowing, rows 8px apart
- A labelled group is named for screen readers, and an unlabelled one adds nothing
- On touch the buttons grow to 44px and keep 8px apart
