# Breadcrumbs

Where a record sits, for pages two or more levels deep.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Array<{ label: string, href?: string }>` |  | From the top of the product down to the current page, which comes last and needs no href. |

## Behaviour

- A nav named Breadcrumb over an ordered list. The last item is the current page, with aria-current, and not a link.
- Links render through the system's link, so production gets client navigation.
- A name over 28 characters is cut, at a word break when there is one near the end, with the full name on hover. It stays reachable without a mouse: the link's accessible name is the full name, the link shows it in full while it has keyboard focus, and a touch screen never cuts it.

## Layout

- The trail wraps instead of scrolling. The current page is never cut: it wraps, and it repeats the page's title.

## States

- Links in the muted text colour, underlined on hover. The current page in the body text colour.

## Rules

- From two levels deep only. Every link has a 24px target, the WCAG minimum for links in a trail, on every pointer.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Breadcrumbs" items="{{trail}}"></x-import>
```

## Scripted checks

- A nav named Breadcrumb over an ordered list, ending on the current page, which is not a link
- Every link has a 24px target
- Every link has a 24px target on a touch screen too
- A long name is cut at 28 characters with the full name on hover, and its accessible name is the full name
- A cut name shows in full while its link has keyboard focus
- On a touch screen nothing is cut
- The current page wraps instead of being cut
- Links show the system's focus ring, in both themes
