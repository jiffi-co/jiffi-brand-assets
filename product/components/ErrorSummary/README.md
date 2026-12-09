# ErrorSummary

After a failed save: a titled list of what stopped it, each line a link to its field.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | `"Fix these and try again"` | Its heading, and its accessible name. |
| `errors` | `{ id: string; message: string }[]` |  | One per problem: the id of its control, and the message its field shows, word for word. Empty renders nothing. |
| `autoFocus` | `boolean` | `true` | Takes focus when it appears and whenever the errors change, so a screen reader reads it first. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The title's heading level. Its size follows the level, as a Card's does. |

## Behaviour

- Takes focus when it appears (role alert, tabIndex -1, named by its title), so a screen reader reads it first and the keyboard is one Tab from the first problem.
- Each line is a link that focuses its control, the first inside a group, with the label scrolled into view. The address stays as it was.
- Another failed save with different errors takes focus again. A re-render with the same errors does not.

## Copy

- The title says what to do: "Fix these and try again". Each line says what is wrong and how to fix it: "Enter an ABN with 11 digits".

## Rules

- For forms longer than about five fields, or whenever a failed save leaves an error out of view. Short forms need only their Field errors.
- Each message matches its Field error word for word. Keep everything the person typed.
- Give it new errors on save, never while the person types: every new set takes focus.
- The summary goes on the next successful save. Never a character on a form error: the mistake is the person's, so the field says it plainly.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="flex max-w-lg flex-col gap-5">
<x-import component-from-global-scope="Jiffi.ErrorSummary" errors="{{failedErrors}}"></x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Business name">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-name" name="billing-name" autocomplete="off"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="ABN" error="Enter an ABN with 11 digits">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-abn" name="billing-abn" autocomplete="off"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Billing email" error="Enter an email address, like name@example.com">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-email" name="billing-email" autocomplete="off"></x-import>
</x-import>
</div>
```

## Scripted checks

- It is an alert named by its title, and focusable from script only
- Pressing save makes it appear and take focus, one Tab from the first problem
- Every link focuses its own field, and the address stays put
- Each message matches its field's error word for word
