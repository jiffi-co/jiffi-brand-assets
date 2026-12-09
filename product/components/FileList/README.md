# FileList

The files after a drop: each with its name, size, progress and a way to remove it.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `files` | `Array<{ id?: string; name: string; size?: number; progress?: number \| null; status?: "queued" \| "uploading" \| "done" \| "failed"; error?: string }>` |  | The files. Size in bytes; progress from 0 to 100 while uploading, left out while the length is unknown. A failed file's error says what went wrong, then what to do. |
| `onRemove` | `(id: string) => void` |  | Adds a remove button to each file, named Remove [file]. The product takes the file out of files. |
| `onRetry` | `(id: string) => void` |  | Adds a Retry button to each failed file. The product starts the upload again and sets the file uploading. |
| `label` | `string` | `"Files"` | The list's name for screen readers. |
| `empty` | `ReactNode` | `"No files added yet."` | What the list says when it holds no files. |

## Behaviour

- Each file shows its name in full (a long one wraps), its size, and its state in a word and an icon: Waiting to upload, Uploaded, Upload failed. While it uploads, a Progress bar names it and says the numbers in words beside the bar: 1.1 of 2.4 MB.
- A failed file says why and what to do next, with Retry under the reason. Retry starts it again, and focus moves to the file's remove button, since Retry has gone.
- Remove is named for the file. Removing one moves focus to the next file's remove button, or the one before after the last, or the list itself once it is empty, so focus never falls to the page. Focus moves only once the product has taken the file out, and only if it was still in the list, so a product that asks first never has focus pulled back.
- A screen reader hears a file finish, fail, start again or go, through a polite live region, and never each percent or the state the list loaded in.
- An upload of unknown length is an indeterminate bar, never a made-up percentage; a missing size is left out, never shown as zero. Under reduced motion the bar slows right down instead of stopping.

## Layout

- Under 400px of its own width the rows tighten. The actions stay beside the name; the name wraps rather than truncating.

## States

- Waiting, uploading (known or unknown length), uploaded, failed with its reason, and empty.

## Copy

- A failure names what failed and the next step: The connection dropped. Retry, or remove the file and choose it again.
- Sizes use the unit that suits them: 820 KB, 2.4 MB.

## Rules

- Put it under the FileDrop that takes the files. The FileDrop turns away a wrong type; a size limit or a server's refusal is a failed file here, with its reason.
- Remove is a 32px target, 40px on touch, with 8px between it and Retry there.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.FileList" files="{{files}}" on-remove="{{removeFile}}" on-retry="{{retryFile}}" label="Bank statements"></x-import>
```

## Scripted checks

- Each file shows its size, its progress in words while it uploads, and its state in a word and an icon
- Remove takes a file away and moves focus to the next file's remove button, then the one before, then the list
- Retry after a failure starts the upload again, says so, and keeps focus in the row
- Remove and Retry are named for the file, 32px, and 40px on touch with 8px between them
- An unknown length is an indeterminate bar and a missing size is left out, never zero
- Narrow, the actions stay beside the name and a long name wraps in full
- A failure reads in danger at 4.5:1 on the list, with its icon, in both themes
- Under reduced motion, an upload of unknown length slows right down instead of stopping
- Forced colours keep the bar's fill and every state's icon
