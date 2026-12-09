# Switch

A setting that applies at once, with no Save.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Names the setting, never On or Off. |
| `checked` | `boolean` |  | On, when the page holds it. |
| `defaultChecked` | `boolean` |  | On to start with, when the Switch holds it. |
| `onChange` | `(checked: boolean) => void` |  | Called with the new state. The setting applies at once. |
| `disabled` | `boolean` | `false` | Faded and unchangeable. Say why nearby. |
| `name, id` | `string` |  | For a native form post, and to point at the switch. |

## Behaviour

- Space toggles it, and so does a press on its label.
- A screen reader hears the label, switch, then on or off.

## States

- On, off and disabled. The off track is drawn in line-control, so it stays visible; the on track is primary.
- The thumb slides where motion is welcome and simply moves under reduced motion.

## Rules

- The label names the setting, never On or Off. If turning it on needs a confirmation or a save, use a Checkbox in a form.
- On a settings page the switch sits before its label. A 24px hit area, 44px on touch, where each row grows to 44px.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Switch" label="Email me when a payment fails"></x-import>
<x-import component-from-global-scope="Jiffi.Switch" label="Show amounts including GST" default-checked="{{yes}}"></x-import>
<x-import component-from-global-scope="Jiffi.Switch" label="Two-step sign-in (your organisation requires it)" disabled="{{yes}}" default-checked="{{yes}}"></x-import>
<x-import component-from-global-scope="Jiffi.Switch" label="Weekly summary (not on your plan)" disabled="{{yes}}"></x-import>
```

## Scripted checks

- Space toggles it, and so does its label
- Disabled cannot be changed, by key or by its label
- Both tracks hold 3:1 against the surface, and focus shows the outline, in both themes
- A 24px hit area
- Touch: a 44px hit area and 44px rows
- Forced colours keep on and off apart
- Under reduced motion the thumb moves without sliding
