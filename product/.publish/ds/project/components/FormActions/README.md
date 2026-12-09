# FormActions

The row that ends a form: Cancel, then the one primary, above a hairline.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `align` | `"end" \| "start"` | `"end"` | Right-aligned by default; start for narrow forms. |
| `destructive` | `ReactNode` |  | A destructive action, a danger Button, kept apart at the other end of the row. |
| `changed` | `boolean` | `false` | The section has changes nobody has saved: an Unsaved changes warning shows beside the actions, said once. Save is primary while it is set, secondary at rest. |
| `changedLabel` | `string` | `"Unsaved changes"` | The warning's words. |
| `children` | `ReactNode` |  | Cancel, then the one primary. |

## Behaviour

- The tab order follows the screen: the destructive action first when it sits on the left.
- With changed, an Unsaved changes warning badge shows beside the actions, in a polite status that is there from the start, so it is said once when the first change makes it appear.

## Layout

- Buttons wrap rather than overflow a narrow form, and the destructive action keeps its end.
- Cancel and the primary wrap as one: on a phone the Unsaved changes warning keeps the first line and the two buttons move under it together, so the primary never sits alone.

## Rules

- Cancel immediately left of the one primary, right-aligned above a hairline.
- A destructive action sits apart, on the left, as a danger button.
- The primary names the result ("Save billing"), never "Submit".
- Save stays quiet until the section has changes: secondary at rest, the one primary once changed, with the warning beside it. A page of sections then never shows two live primaries, and says which section is unsaved.

## Review

- A settings page showed two primary Saves, both live with nothing changed (a pilot's round 1).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.FormActions"><x-import component-from-global-scope="Jiffi.Button">Cancel</x-import><x-import component-from-global-scope="Jiffi.Button" variant="primary">Save billing</x-import></x-import>
```

## Scripted checks

- The primary ends the row, with Cancel immediately left of it
- At rest nothing is said and Save is quiet; with changes a polite warning shows beside the one primary
- At phone width with unsaved changes, Cancel and the primary stay together on one line
- A destructive action sits apart on the left, first in the tab order
- A hairline sits above the row, in both themes
- Start alignment puts the buttons at the left edge
