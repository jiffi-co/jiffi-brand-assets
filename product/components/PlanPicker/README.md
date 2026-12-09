# PlanPicker

One plan from two to five, shown as cards that say what each includes and costs.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `legend` | `ReactNode` |  | Names the choice, in sentence case: Choose a plan. The group's accessible name. |
| `plans` | `Array<{ value: string; name: string; price: number \| null; period?: string; description?: string; features?: string[]; badge?: string; disabled?: boolean }>` |  | Two to five plans. The price is a number in the market's currency, read through the formatter; 0 reads as Free and null as Price on request. |
| `value` | `string` |  | The chosen plan, when the page holds it. |
| `defaultValue` | `string` |  | The plan chosen to start with. Preselect the safest or most common. |
| `onChange` | `(value: string) => void` |  | Called with the chosen plan's value. |
| `hint` | `ReactNode` |  | Why the choice matters, under the legend. |
| `error` | `ReactNode` |  | What is wrong and how to fix it, with an icon. Announced when it appears. |
| `name` | `string` |  | The radios' name, for a native form post. |
| `currency` | `string` |  | The currency code, when it is not the market's own. |
| `required` | `boolean` | `false` | A plan must be chosen before the form saves. |

## Behaviour

- A native radio group drawn as cards: Tab enters at the chosen plan, the arrow keys move the choice and skip a plan that is not offered, and a press anywhere on a card chooses it.
- Each plan's name is its radio's label, and its price, description, features and flag are read with it: Standard, radio button, $49 per month.
- Prices go through the formatter's currency style, in the market's locale: $49, $99.50. A price of 0 reads as Free, and a price people ask for reads as Price on request; neither is drawn as zero.
- The chosen card takes a primary edge on the selected tint, and its radio fills. Focus from the keyboard draws the system's ring around the whole card. Forced colours outline the chosen card in Highlight.

## Layout

- Side by side from 560px of its own width, each card at least 160px and all the same height; one column below that.

## States

- Unchosen, chosen, hover, focus, not offered (faded, with the reason in its description), and the group's error.

## Copy

- Names are a word or two. The description says who it suits. Features are short lines without full stops, and each card lists what is different, starting with Everything in [plan].
- Flags are a word or two of fact: Most popular, Current plan.

## Rules

- Two to five plans people compare side by side. More than five, or plans that need no comparing: a Select.
- Preselect the safest or most common plan, as a RadioGroup does.

## Accepted

- Prices are formatted numbers, so the sample prices on the board carry no [brackets]; the features' sample figures do.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.PlanPicker" legend="Choose a plan" hint="Change plans at any time. We work out the difference on your next bill." plans="{{plans}}" default-value="standard" name="plan"></x-import>
```

## Scripted checks

- Tab enters at the chosen plan and the arrow keys move the choice, skipping a plan that is not offered
- Each plan is named by its name, and read with its price, description, features and flag
- Prices read through the formatter in the market's currency; 0 is Free and a quoted price says so
- A press anywhere on a card chooses it; a plan not offered cannot be chosen
- The chosen card takes a primary edge at 3:1, and keyboard focus rings the whole card, in both themes
- Side by side from 560px of its own width, the same height, and stacked below it
- The group's error is announced and carries an icon
- Forced colours outline the chosen card and keep focus visible
- Touch: every card is a target far past 44px, with room between them
