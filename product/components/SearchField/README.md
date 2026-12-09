# SearchField

Filters what is on screen as the person types.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `placeholder` | `string` |  | Says what is searched (Search clients). It is the accessible name unless aria-label is set. |
| `shortcut` | `string` |  | A single key, such as /, that focuses the field. Shown in the field until it has focus or a value. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. |
| `aria-label` | `string` |  | A name other than the placeholder. A canvas board writes aria-label, which arrives as ariaLabel; both work. |
| `value, defaultValue, onChange` | `native` |  | Every native input prop passes through; the ref is the input. |

## Behaviour

- A search field (role searchbox), named by its placeholder. Escape clears it, as the browser does.
- The shortcut never fires while someone types in another field, or when Root turns shortcuts off. It is announced as the field's keyboard shortcut.
- Inside a Field, the Field's label names it instead of the placeholder.

## States

- The input's edge: a 2px focus edge in place of the outline. The key hint hides on focus, once there is a value, and on touch screens.

## Rules

- Searching everything (records, people, actions, the assistant) is the AskBar's job or the CommandMenu's, not this field's.

## Review

- Shortcuts were advertised and not wired (round 2).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; align-items: end; width: 100%;">
<x-import component-from-global-scope="Jiffi.SearchField" placeholder="Search clients" shortcut="/"></x-import>
<x-import component-from-global-scope="Jiffi.Field" label="Note to self">
<x-import component-from-global-scope="Jiffi.TextInput" placeholder="[Call back after 2 pm]"></x-import>
</x-import>
</div>
```

## Scripted checks

- The placeholder is its accessible name, and the shortcut is advertised
- With single keys turned off, the key is neither shown nor announced
- / focuses it from the page, without typing a slash
- / never fires while someone types in another field
- / does nothing when Root turns single-key shortcuts off
- Focus is a 2px edge in the focus colour, in both themes
- Touch: 40, 44 and 48px tall with 16px text, and the key hint hides
