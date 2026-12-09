# Checkbox

A choice saved with a form.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | States the outcome: Email the [client] a copy. |
| `description` | `ReactNode` |  | A line under the label, read with the box. |
| `checked` | `boolean` |  | Ticked, when the page holds it. |
| `defaultChecked` | `boolean` |  | Ticked to start with, when the Checkbox holds it. |
| `onChange` | `(checked: boolean) => void` |  | Called with the new state. |
| `indeterminate` | `boolean` | `false` | Some selected: a dash, read as mixed. Its parent decides when it ends. |
| `disabled` | `boolean` | `false` | Faded and unchangeable. Say why in the description. |
| `required` | `boolean` | `false` | Must be ticked before the form saves. |
| `error` | `ReactNode` |  | What is wrong and how to fix it, with an icon. Announced when it appears. |
| `name, value, id` | `string` |  | For a native form post, and for an ErrorSummary to link to the box. |

## Behaviour

- Space toggles it. Clicking the label toggles it too.
- A screen reader hears the label, checkbox, its state (checked, not checked or mixed), then the description and any error.
- The error is announced through a polite live region that is there from the start.

## States

- Checked, unchecked, indeterminate (a dash), disabled, and invalid (a danger edge with the error under the label).

## Rules

- An 18px box with a 24px hit area, 44px on touch, where each row grows to 44px so neighbouring targets never overlap.
- A setting that applies at once is a Switch. The label states the outcome.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Checkbox" label="Email the [client] a copy"></x-import>
<x-import component-from-global-scope="Jiffi.Checkbox" label="Attach the receipt" default-checked="{{yes}}"></x-import>
<x-import component-from-global-scope="Jiffi.Checkbox" label="All invoices on this page" description="2 of 5 selected" indeterminate="{{yes}}"></x-import>
<x-import component-from-global-scope="Jiffi.Checkbox" label="Send a payment reminder" description="Reminders are off for this [client]." disabled="{{yes}}"></x-import>
<x-import component-from-global-scope="Jiffi.Checkbox" label="Copy the bookkeeper in" disabled="{{yes}}" default-checked="{{yes}}"></x-import>
```

## Scripted checks

- Space toggles it, and so does its label
- Some selected reads as mixed and shows a dash
- Disabled cannot be changed, by key or by its label
- An 18px box with a 24px hit area
- Touch: the hit area grows to 44px and each row to 44px
- The box edge holds 3:1, and focus shows the outline, in both themes
- The error is read with the box, carries an icon and is announced
- Forced colours keep the tick visible
