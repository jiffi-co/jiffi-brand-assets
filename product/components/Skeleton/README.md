# Skeleton

Grey shapes where content is about to appear, in that content's layout.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `width` | `number \| string` | `the full width` | px, or any CSS length. |
| `height` | `number \| string` | `16` | px, or any CSS length. Lines set their own. |
| `circle` | `boolean` | `false` | A circle the width across, in an avatar's place. |
| `lines` | `number` |  | Lines of text: 12px bars on the body text's 20px rhythm, the last one shorter, so nothing jumps when the words arrive. |
| `label` | `string` |  | Said once to screen readers as a polite status: "Loading clients". The shapes themselves are hidden. Give it to one skeleton per area. |

## Behaviour

- Every shape is hidden from screen readers. label says Loading once, nearby, as a polite status.
- It stays out of sight for the first 800ms and then fades in, so a load that finishes inside a second shows nothing at all.
- It shimmers with a slow pulse while motion is welcome, and stands still under reduced motion.

## Layout

- Shapes take the layout of what is coming: lines where text will be, a circle where an avatar will be, a block where a chart will be.
- Lines are 12px bars 8px apart, which is the body text's 20px line, so the content lands without moving anything.
- The fill is the line colour: a step darker than the surface in light, a step lighter in dark. surface-sunken is near black in dark, and a large skeleton in it reads as a hole.

## States

- Shimmering, or still under reduced motion. In forced colours, where fills disappear, each shape keeps a dashed edge.

## Rules

- Use it when content arrives in place. When waiting on another system, use LoadingState and name the system.
- Under a second, show nothing: the fade-in waits for you.
- Never draw a skeleton for a value that failed to load. Say it is missing.

## Review

- Reduced motion missed the two loops people watch while waiting, the skeleton's shimmer among them (round 1).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Skeleton" lines="{{three}}" width="{{w280}}"></x-import>
<x-import component-from-global-scope="Jiffi.Skeleton" circle="{{yes}}" width="{{w40}}"></x-import>
<x-import component-from-global-scope="Jiffi.Skeleton" width="{{w200}}" height="{{h120}}"></x-import>
```

## Scripted checks

- The shapes are hidden from screen readers, and Loading is said once
- The shimmer stops under reduced motion, and the first second still shows nothing
- With motion welcome the shapes shimmer, after a first moment of nothing
- Lines keep the body text's 20px rhythm
- The shapes sit a step from their ground in both themes: darker in light, lighter in dark, never a black hole
- In forced colours each shape keeps a dashed edge
