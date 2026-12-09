# AIDraftedMarker

One line on a draft: who asked the assistant for it, how the brand check went, and who edited it since.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | The person who asked for the draft. |
| `trigger` | `ReactNode` |  | An auto-draft has no one who asked: what started it takes the name's place, "a new enquiry arrived". |
| `check` | `"passed" \| "issues" \| "checking" \| "not-run" \| "none"` | `"not-run"` | How the brand check went. none where no brand check applies, such as a shift note or an incident summary: the line then says only who drafted it. |
| `issues` | `number` |  | How many issues the check found. |
| `issuesHref` | `string` |  | Where the issues are listed. The line links to them, and the link names what it opens. |
| `editedBy` | `string` |  | Who edited the draft since. The product runs the check again. |
| `describes` | `string` |  | The id of the draft it labels: the marker becomes that item's description, read with it. |

## The line

| State | It reads |
| --- | --- |
| Passed | Drafted with AI by [name], brand check passed |
| Issues | Drafted with AI by [name], brand check found 2 issues (a link to them) |
| Checking | Drafted with AI by [name], checking the brand |
| Not checked | Drafted with AI by [name], brand check not run |
| Edited | Drafted with AI by [name], edited by [name], then how the check went again |
| An auto-draft | Drafted with AI when [trigger], brand check passed |

## Behaviour

- Plain text, tied to the draft as its description (aria-describedby), so a screen reader hears it with the draft. Not a live region: a change of state is not announced.
- The issues link is its only focusable part, and it names what it opens.

## Layout

- One line in the meta style on the draft itself, beside its title or its actions, with the assistant's mark.

## States

- Passed, issues, checking, not checked, edited, and an auto-draft that names what started it.

## Copy

- Each state is a full sentence, in the words of The line. The check's result is in words, never colour alone.

## Rules

- On anything the assistant writes that a person might send or publish, until a person sends it.
- Once a person edits the draft, it says who, and the check runs again.
- Draft in neutral is a person's unfinished work. Drafted with AI is the assistant's.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 16px 20px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; max-width: 560px;">
<x-import component-from-global-scope="Jiffi.Field" label="Reply to [Sam Lee]">
<x-import component-from-global-scope="Jiffi.TextArea" id="reply-draft" rows="4" default-value="Hi [Sam], a reminder that [Invoice 1042] for [$1,280] was due on [9 October]. You can pay it from the link in the original email. Thanks, [Jo]"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.AIDraftedMarker" name="[Jo Ellis]" check="passed" describes="reply-draft"></x-import>
</div>
```

## Scripted checks

- Each state reads as a full sentence, in the catalogue's words
- It is the draft's description, and not a live region
- The issues link is its only focusable part, and names what it opens
- Its words hold 4.5:1, in both themes
