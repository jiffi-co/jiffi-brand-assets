# Avatar

A person, as a photo or initials on a tinted circle. The assistant has an avatar of its own.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | The person's name: their initials, and what a screen reader hears. |
| `src` | `string` |  | A photo. Initials show until it loads, and instead of it when it fails. |
| `size` | `24 \| 28 \| 32 \| 40` | `32` | 24 in dense rows, 28 in lists, 32 by default, 40 in a header. |
| `assistant` | `boolean` | `false` | The assistant's own avatar, in the ai tone. |
| `status` | `"online" \| "away" \| "offline"` |  | Read with the name: "[Name], online". |

## Behaviour

- An image named by the person's name, with the status read after it: "[Name], online". The photo and the initials inside it are decoration.

## States

- Photo, initials and the assistant. Online is a full dot, away a half dot and offline an empty ring, so status never rides on colour alone.
- The same name always gets the same tag tint. Forced colours keep the status dot's drawing.
- The initials take the page's text colour, the ink the tag tints are measured against, wherever the avatar sits: a rail that turns its own text light leaves them alone.

## Rules

- Always with the person's name nearby: an avatar alone names nobody to a sighted person.
- Initials come from the first and last words of the name, without a sample name's brackets.
- A name's tint is never one on a hue the brand keeps off its grounds: the tokens list those tags (avoidTags, from charts.avoid) and lib/product.ts carries them.

## Review

- On a dark rail the initials turned white on a pale tint, about 1.2:1, and no gate measured them, because they are drawn content (a pilot's round 1).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Avatar" name="[Ada Lovelace]" size="{{s24}}"></x-import>
<x-import component-from-global-scope="Jiffi.Avatar" name="[Ada Lovelace]" size="{{s28}}"></x-import>
<x-import component-from-global-scope="Jiffi.Avatar" name="[Ada Lovelace]" size="{{s32}}"></x-import>
<x-import component-from-global-scope="Jiffi.Avatar" name="[Ada Lovelace]" size="{{s40}}"></x-import>
```

## Scripted checks

- The status is read with the name, and the photo inside is decoration
- A photo that fails to load shows the person's initials, never a broken image, so a canvas that refuses the sample still shows a true Avatar
- The four sizes are 24, 28, 32 and 40px, and one name keeps one tint
- Status is a shape as well as a colour: full, half and empty
- Initials hold 4.5:1 on their tint, on a rail that turns its text light too, in both themes
- Forced colours keep the status dot's drawing
