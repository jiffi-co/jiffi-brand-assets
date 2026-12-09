# Kbd

A key, for shortcuts in menus, the command menu and hints.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `string` |  | The shortcut in its Mac form: ⌘K, ⇧⌘P, ⌘↵. Anything that is not a string is shown as it is. |
| `variant` | `"default" \| "rail"` | `"default"` | rail takes the rail's own colours, for a hint on the rail. |
| `platform` | `"auto" \| "mac" \| "other"` | `"auto"` | auto reads the device after the first render. mac and other fix the form, for a board that shows one. |

## The two forms

| Written | On a Mac | On Windows and Linux | Screen readers hear |
| --- | --- | --- | --- |
| ⌘K | ⌘K | Ctrl K | Command K, or Control K |
| ⇧⌘P | ⇧⌘P | Ctrl Shift P | Shift Command P, or Control Shift P |
| ⌘↵ | ⌘↵ | Ctrl Enter | Command Return, or Control Enter |

## Behaviour

- Write the Mac form. On Windows and Linux it shows Ctrl, Alt and Shift in that order, spaced: Ctrl Shift P.
- Screen readers hear the keys in words (Command K), because the symbols are read as symbols or not at all.
- The server cannot know the device, so the first render is the Mac form and the browser corrects it.
- A single-character hint (/ or G) hides while Root's shortcuts setting is off, since the key does nothing then. Hints with Cmd or Ctrl, and named keys such as Esc, stay.

## Layout

- Hidden on touch screens, where nobody has the keys. It sits inline in a sentence, a menu row or a tooltip.

## Rules

- Only for a shortcut that works.
- One key style everywhere. No hand-styled kbd in product code.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Kbd">⌘K</x-import>
<x-import component-from-global-scope="Jiffi.Kbd">⇧⌘P</x-import>
<x-import component-from-global-scope="Jiffi.Kbd">⌘↵</x-import>
<x-import component-from-global-scope="Jiffi.Kbd">/</x-import>
```

## Scripted checks

- Written in the Mac form, it shows Ctrl, Alt and Shift on Windows and Linux
- On an Apple device it keeps the Mac form
- On a Windows device it corrects itself to the Ctrl form
- Screen readers hear the keys in words, and never the symbols
- A single-key hint hides while single-key shortcuts are off, and the rest stay
- Hidden on touch screens
- The rail variant takes the rail's colours, in both themes
- The default key reads clearly on its own fill, in both themes
