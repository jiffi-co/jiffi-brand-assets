# SegmentedControl

Two to five views of the same content: Day, Week, Month; List, Board.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` | `Array<string \| { value: string; label: string; icon?: IconName; disabled?: boolean }>` |  | Two to five views. A string is both the value and the label. |
| `value` | `string` |  | The chosen option, when the parent holds it. |
| `defaultValue` | `string` |  | The option chosen at first, when the control holds it. The first option when neither is set. |
| `onChange` | `(value: string) => void` |  | Called with the new value as soon as the selection moves, by press or by key. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall. Options are 40px on a touch screen (44px at lg). |
| `label` | `string` |  | Required. The group's name, read before the options (Calendar view). |
| `disabled` | `boolean` | `false` | Fades the whole control and takes it out of the tab order. |

## Behaviour

- A radio group named by its label. Screen readers hear the group, then each option as a radio, checked or not, with its position.
- Tab enters at the selected option, and Tab again leaves the group.
- Arrows, Home and End move the selection and the focus together. Left and Up go back, Right and Down go on, and the ends wrap round.
- Enter and Space on the chosen option keep it chosen: there is always one.

## Layout

- Every option is as wide as the widest, so the thumb is placed by arithmetic and is right on the server's first paint.
- It is as wide as its options. Given w-full it fills a narrow column, and the options share the width evenly.

## States

- The selection slides to the chosen option. Under reduced motion nothing moves: the chosen option takes the thumb's look itself and fades in.
- In forced colours the chosen option is outlined in Highlight, because the thumb's fill and edge are dropped.
- Hover darkens an option's text and washes its segment; the chosen option keeps its thumb.

## Rules

- Changes the view at once. Not for moving between pages (Tabs) or for settings (RadioGroup).
- Two to five options, each one or two words. Options are 40px on touch.

## Review

- The starter's controls lost their state in forced colours (round 2, section 2.9): the chosen option is checked there, with nothing outlined at rest.

## Accepted

- Options are 40px on touch rather than 44px (section 2.5). At 44px they crowd a phone toolbar for no gain in accuracy.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.SegmentedControl" label="Calendar view" options="{{days}}" default-value="Week"></x-import>
```

## Scripted checks

- Its corners are radius-action at every size, and its options sit 2px inside them
- A radio group named by its label, each option a radio
- Tab enters at the selected option
- The group is one tab stop: Tab again leaves it
- Arrow keys move the selection and the focus together, and wrap at the ends
- Home and End move the selection and the focus to the first and last option
- Enter and Space keep the chosen option chosen
- Given the column's width, the options share it evenly and the thumb still fits its option
- A press selects at once, and onChange hears the value
- Heights are 32, 36 and 44px, and options are 40px on touch
- Options grow to 40px on touch, 44px at lg
- Focus shows the system's outline in the focus colour, in both themes
- The selection slides to the chosen option
- Under reduced motion nothing slides: the chosen option fades in on its own
- In forced colours the chosen option is outlined, and nothing else draws an outline at rest
- Disabled takes the whole control out of the tab order
