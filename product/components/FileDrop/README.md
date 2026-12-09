# FileDrop

A drop zone with a real button, so keyboard, screen-reader and touch users never depend on dragging.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | What to drop, and where it goes: Drop the [bank statements] here. |
| `description` | `ReactNode` |  | The rule in words: CSV or XLSX, up to 20 MB. |
| `browseLabel` | `string` | `"Choose files"` | The real button's label. Choose a file when multiple is off. |
| `accept` | `string` |  | The types it takes, as an input's accept: .csv,.xlsx or image/*. Checked on a drop as well as on choosing. |
| `multiple` | `boolean` | `false` | Takes several files at once. |
| `maxSize` | `number` |  | The largest file it takes, in bytes. A bigger one is turned away on a drop or on choosing, naming the file and the limit in words, before anything is uploaded. Say the same limit in description. |
| `error` | `ReactNode` |  | What went wrong and how to fix it: a file too big, an upload that failed. Announced when it appears. |
| `onFiles` | `(files: File[]) => void` |  | The files that passed the type, size and count checks. |
| `dragOver` | `boolean` | `false` | Design mode: draws the zone as a file is dragged over it, for a board. |

## Behaviour

- The button opens the file picker, from a press, Enter or Space. The zone takes a drop as well.
- A screen reader hears the button's label, then the title, the rule and any error.
- A wrong type, a file over maxSize, or several files where it takes one, is turned away with the reason and the fix. The error is announced through a polite live region that is there from the start.
- A file that is the wrong type is named for its type before its size.

## Layout

- A row from 520px of its own width: icon, words, then the button. Below that it stacks and centres.

## States

- At rest a dashed line-control edge. Dragged over, a solid primary edge on the selected tint; forced colours keep the solid edge. An error turns the edge danger and shows under the rule.

## Copy

- The title says what to drop. The description gives the rule in words. Errors name the file, the reason and the fix: [march].pdf is the wrong type. Choose CSV or XLSX. [site-photos].zip is over 10 MB. Choose a smaller one.

## Rules

- After a drop, list each file with its progress and a way to remove it (the file list is to build, 05-components.md section 4).
- Reject a wrong file with the reason and the fix, never silently.
- Set maxSize whenever the description states a limit, so a file over it is turned away when it is chosen, not after an upload. error stays for what only the product knows, such as an upload that failed.

## Accepted

- browseLabel says Choose a file when multiple is off, where the reference always said Choose files: one file is what the button does.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; width: 100%;">
<x-import component-from-global-scope="Jiffi.FileDrop" title="Drop the [bank statements] here" description="CSV or XLSX, up to 20 MB each" accept=".csv,.xlsx" multiple="{{yes}}" on-files="{{addStatements}}"></x-import>
<p data-added="" style="margin: 0; font-family: var(--font-sans); font-size: 13px; line-height: 18px; color: var(--text-muted);">{{added}}</p>
<x-import component-from-global-scope="Jiffi.FileDrop" title="Drop the signed [contract] here" description="PDF, up to 10 MB" accept=".pdf" max-size="{{tenMB}}"></x-import>
</div>
```

## Scripted checks

- The button opens the file picker from the keyboard
- A file of the right type reaches onFiles
- A wrong file is turned away with the reason and the fix, read with the button and announced
- Several files on a zone that takes one are turned away, saying to drop one
- A file over maxSize is turned away naming the limit, read with the button and announced, and one under it is taken
- Dragging files over shows a solid edge, and leaving clears it
- Forced colours keep the dragged-over edge apart from the resting one
- A product's error is read with the button, with an icon
- A file turned away shows over an older error from the product
- It sits in a row when wide and stacks when narrow
- Touch: the button is 44px tall
