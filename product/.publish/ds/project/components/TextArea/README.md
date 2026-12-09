# TextArea

Multi-line text for notes and messages.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `rows` | `number` |  | Lines to show. It never starts under 96px, and people can drag it taller. |
| `maxLength` | `number` |  | A hard limit. Only then does a count show, read with the field. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled` | `boolean` | `false` | Faded and unchangeable. Say why in the Field's hint. |
| `readOnly` | `boolean` | `false` | A dashed edge. The hint says where the text comes from. |
| `secret` | `boolean` | `false` | For a password, key or token someone types or pastes. Turns off autocomplete, autocapitalise, autocorrect and spellcheck; these win over the same props passed beside it. |
| `value, defaultValue, onChange` | `native` |  | Every native textarea prop passes through; the ref is the textarea. |

## Behaviour

- It starts at 96px and resizes vertically.
- With a hard limit, the count is read with the field, and a polite live region says so once when the limit is reached, never on every key.
- A secret field sets autocomplete off, autocapitalize none, autocorrect off and spellcheck false. Paste is never blocked.

## States

- The same edge as TextInput: a 2px focus edge, a danger edge that stays danger when focused, a dashed edge when read-only.

## Copy

- The label says what the text is for: Notes for finance, Message to the [client].

## Rules

- Show a character count only when there is a hard limit. 16px text on touch.
- Set secret on any field where a person types or pastes a password, key or token, so the value arrives exactly as typed: a phone capitalises and corrects nothing, its keyboard learns nothing, and no browser spelling service reads it. Leave a secret field without a placeholder. Fields that are not secret keep the browser's defaults.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Notes for finance" hint="Finance sees these with the invoice.">
<x-import component-from-global-scope="Jiffi.TextArea" rows="3" placeholder="[Paid by card on the day]"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Message to the [client]">
<x-import component-from-global-scope="Jiffi.TextArea" rows="3" maxlength="{{limit}}" default-value="Thanks for your order. Your invoice is attached."></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Alarm and key safe codes for the [site]" hint="Paste them as they are.">
<x-import component-from-global-scope="Jiffi.TextArea" rows="3" secret="{{yes}}"></x-import>
</x-import>
</div>
```

## Scripted checks

- It starts at 96px and resizes vertically
- A count shows only with a hard limit, is read with the field, and the limit is said once
- A secret field turns off autocomplete, autocapitalise, autocorrect and spellcheck, and other fields keep the browser's defaults
- Focus is a 2px edge, and invalid stays danger when focused, in both themes
- Read-only is a dashed edge; disabled cannot be typed in
- Touch: 16px text
