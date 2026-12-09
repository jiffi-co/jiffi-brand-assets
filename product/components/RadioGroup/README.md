# RadioGroup

One choice from two to five options that people should see side by side.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `legend` | `ReactNode` |  | Names the choice, in sentence case. The group's accessible name. |
| `name` | `string` |  | The form field's name, for a native form post. |
| `options` | `Array<string \| { value: string; label: string; description?: string; disabled?: boolean }>` |  | Two to five. A description sits under its label and is read with it. |
| `value` | `string` |  | The chosen option, when the page holds it. |
| `defaultValue` | `string` |  | The option chosen to start with. Preselect the safest or most common one. |
| `onChange` | `(value: string) => void` |  | Called with the chosen option's value. |
| `hint` | `ReactNode` |  | Why the choice matters, under the legend, read with the group. |
| `error` | `ReactNode` |  | What is wrong and how to fix it, with an icon. Announced when it appears. |
| `required` | `boolean` | `false` | A choice must be made before the form saves. |
| `disabled` | `boolean` | `false` | The whole group, faded and unchangeable. One option can be disabled on its own. |

## Behaviour

- A radio group: Tab enters at the chosen option (or the first), the arrow keys move the choice and focus together and skip a disabled option, and Space chooses the focused one.
- A screen reader hears the legend as the group's name, then each option as a radio button with its place (1 of 3) and its description. The hint and any error are read with the group.
- The error is announced through a polite live region that is there from the start.

## Layout

- Options without descriptions sit side by side once the group itself is 480px wide, and stack below that. Options with descriptions always stack.

## States

- Chosen, not chosen, a disabled option, a disabled group, and invalid (a danger edge on every circle, with the error under the options).

## Rules

- Preselect the safest or most common option. More than five options: a Select.
- An 18px circle with a 24px hit area, 44px on touch, where each option grows to 44px.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: 520px minmax(0, 1fr); gap: 24px 40px; width: 100%;">
<x-import component-from-global-scope="Jiffi.RadioGroup" legend="Pay run" name="frequency" options="{{frequencies}}" default-value="Fortnightly"></x-import>
<x-import component-from-global-scope="Jiffi.RadioGroup" legend="When to send invoices" hint="You can change this for each [client]." name="sending" options="{{sending}}" default-value="approved"></x-import>
</div>
```

## Scripted checks

- Tab enters at the chosen option, and the arrow keys move the choice and focus together
- The arrow keys skip a disabled option
- Space chooses the focused option in a group with no choice yet
- Each option's description is tied to its radio, so a screen reader hears it with the option
- The legend names the group, and the hint and error are read with it and announced
- Short options sit side by side when there is room, and stack when narrow
- An 18px circle with a 24px hit area
- Touch: the hit area grows to 44px and each option to 44px
- The circle edge holds 3:1, and focus shows the outline, in both themes
- Forced colours keep the chosen dot visible
