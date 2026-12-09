# Field

One control with its label above it, an optional marker, a hint and an error, wired together.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | A noun in sentence case, with no colon. |
| `hint` | `ReactNode` |  | The format, or why it matters. An error replaces it. |
| `error` | `ReactNode` |  | What is wrong and how to fix it. Set it when the person leaves the field or saves, never while they type. |
| `optional` | `boolean` | `false` | Shows (optional) after the label. Mark optional fields, not required ones. |
| `required` | `boolean` | `false` | Sets required and aria-required on the control, with no visible marker. |
| `htmlFor` | `string` |  | The id to give the control. A control that already has an id keeps it, and the label follows it. |
| `children` | `ReactNode` |  | One control: TextInput, TextArea, Select, NumberInput, or plain markup. |

## Behaviour

- Gives the control its id, aria-describedby, invalid and required, and keeps an id the control already has, so an ErrorSummary can link to it.
- Finds the control inside whatever wraps it. A canvas wraps every mounted component in a plain element, and a library's control or plain markup is wired the same way.
- Clicking the label focuses the control. A Select is focused, not opened, as a native select is.
- A screen reader hears the label, the control, then the hint, or the error in its place. Required is read as required.
- The error is announced through a polite live region that is there from the start, so it speaks when an error appears and never for the state the page loads in.

## Layout

- The label sits 6px above the control, the hint or error 6px below. Size the control inside with max-w-*: the Field fills its column.

## Copy

- Labels are nouns in sentence case with no colon: Invoice email, Purchase order.
- Hints give the format or why it matters: 11 digits, from the [business] registration.
- Errors say what is wrong and how to fix it: Enter an ABN with 11 digits.

## Rules

- Labels go above fields. Mark optional fields, not required ones.
- An error replaces the hint, carries an icon as well as colour, and appears when the person leaves the field or saves, never while they type.
- A read-only value says where it comes from and where to change it, in the hint.

## Review

- A settings field validated only on save, and field errors gained their icon (round 4).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Invoice email" hint="Invoices and receipts go here.">
<x-import component-from-global-scope="Jiffi.TextInput" type="email" autocomplete="email" placeholder="[name]@example.com"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Purchase order" optional="{{yes}}">
<x-import component-from-global-scope="Jiffi.TextInput" id="purchase-order" placeholder="[PO-1042]"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Legal name" required="{{yes}}" hint="As it appears on the [business] registration.">
<x-import component-from-global-scope="Jiffi.TextInput" autocomplete="organization"></x-import>
</x-import>
</div>
```

## Scripted checks

- Clicking the label focuses the control: an input, a Select (not opened) and plain markup
- The Field finds its control inside the wrapper and gives it an id, the hint and required
- A control that has its own id keeps it, and the label follows, so an ErrorSummary can link to it
- Required sets required and aria-required with no visible marker; optional says so
- An error replaces the hint, carries an icon, and is read with the control
- An error appears when the person leaves the field, never while they type, and is announced
- Read-only shows a dashed edge and a lock; disabled keeps its hint saying why
