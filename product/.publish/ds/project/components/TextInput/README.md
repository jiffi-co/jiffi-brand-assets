# TextInput

A single-line field.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, always with 16px text there. |
| `icon` | `IconName` |  | An icon at the start, in the muted text colour. |
| `prefix` | `ReactNode` |  | Text before the value, such as $ or https://. Read with the field. |
| `suffix` | `ReactNode` |  | Text after the value, such as kg, % or per hour. Read with the field. |
| `invalid` | `boolean` | `false` | A danger edge that stays danger when focused. Inside a Field, its error sets this. |
| `disabled` | `boolean` | `false` | Faded and unchangeable. Say why in the Field's hint. |
| `readOnly` | `boolean` | `false` | A dashed edge and a lock. The hint says where the value comes from and where to change it. |
| `secret` | `boolean` | `false` | For a password, key or token someone types or pastes. Turns off autocomplete, autocapitalise, autocorrect and spellcheck; these win over the same props passed beside it. |
| `type, inputMode, autoComplete` | `native` |  | Set them, so phones show the right keyboard and browsers can fill the field. Every native input prop passes through. |

## Behaviour

- The prefix and suffix are read with the field, before any hint or error.
- A press on the icon, prefix or suffix puts the caret in the field.
- The ref is the input, so a Field, an ErrorSummary or a page can focus it.
- A secret field sets autocomplete off, autocapitalize none, autocorrect off and spellcheck false. Paste is never blocked.

## States

- Focus is a 2px focus edge: the border in focus plus a 1px ring, in place of the outline.
- Invalid is a danger edge that stays danger when focused.
- Read-only is a dashed edge and a lock. Disabled fades.

## Copy

- A placeholder shows an example ([name]@example.com), never the label or an instruction.

## Rules

- 36px, or 44px on touch with 16px text, so iOS never zooms.
- The border is line-control, 3:1 on every surface it sits on.
- Set type, inputMode and autoComplete. A read-only value says where it comes from and where to change it.
- Put it in a Field, which names it.
- Set secret on any field where a person types or pastes a password, key or token, so the value arrives exactly as typed: a phone capitalises and corrects nothing, its keyboard learns nothing, and no browser spelling service reads it. Fields that are not secret keep the browser's defaults.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 24px; width: 100%;">
<x-import component-from-global-scope="Jiffi.Field" label="Reference">
<x-import component-from-global-scope="Jiffi.TextInput" size="sm" placeholder="[INV-0042]"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Client name">
<x-import component-from-global-scope="Jiffi.TextInput" autocomplete="organization" placeholder="[Harbour Street Bakery]"></x-import>
</x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Email">
<x-import component-from-global-scope="Jiffi.TextInput" size="lg" type="email" autocomplete="email" placeholder="[name]@example.com"></x-import>
</x-import>
</div>
```

## Scripted checks

- Focus is a 2px edge in the focus colour, on a plain input and on one with a prefix, in both themes
- Invalid is a danger edge that stays danger when focused
- The edge holds 3:1 against the field's fill and the surface behind it, in both themes
- The prefix and suffix are read with the field, and pressing them puts the caret in it
- A secret field turns off autocomplete, autocapitalise, autocorrect and spellcheck, and other fields keep the browser's defaults
- Read-only is a dashed edge and a lock, and says where the value comes from
- Forced colours keep focus visible, on a plain input and on one inside a wrapper
- 32, 36 and 44px tall with 14 and 16px text on a desktop
- Touch: 40, 44 and 48px tall, always with 16px text
