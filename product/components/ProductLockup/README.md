# ProductLockup

The mark with the product's name, for the top of the rail, sign-in and product emails.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `product` | `string` | `the name in lib/product.ts` | The product's name as people say it. |
| `color` | `"auto" \| "on-light" \| "on-dark" \| "ink" \| "rail"` | `"auto"` | As Logo. With ink, the name takes the text colour around it too. |
| `layout` | `"inline" \| "stacked"` | `"inline"` | Inline, with a hairline between mark and name, or stacked, the name under the mark. |
| `height` | `number` |  | The mark's height in px, the logo system's preferred size by default. |
| `href` | `string` |  | Makes the whole lockup one link, named "[Brand] [product]", or the brand alone when the product has its name. |
| `tone` | `"default" \| "rail"` | `"default"` | `rail` on the rail and the top bar: the name takes the rail's strong text colour, and the rail asks for the mark drawn for its ground. |

## Behaviour

- With href the whole lockup is one link named "[Brand] [product]", and the logo inside it is hidden, so nothing is read twice.
- A product that carries the brand's own name is the mark alone, with no hairline and no name beside it, and its link is named for the brand once.

## Layout

- A long name is cut with an ellipsis rather than widening the rail. The link's name keeps it whole for screen readers.
- Under a 24px mark the name steps down from the heading style to the label style.

## Rules

- The name is never larger than the mark. One per screen, top left.
- How the name is set is a brand-to-product decision: the body face in bold by default.

## Review

- A product named for its brand read "[Brand] / [BRAND]", and its link was named twice (a pilot's round 1).

## Open

- A name cut short is whole for screen readers but still cut for sighted keyboard and touch users. Keep product names short enough to fit the rail.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="flex flex-wrap items-start gap-12">
<x-import component-from-global-scope="Jiffi.ProductLockup" product="[Rosters]"></x-import>
<x-import component-from-global-scope="Jiffi.ProductLockup" product="[Rosters]" layout="stacked" height="{{h32}}"></x-import>
</div>
```

## Scripted checks

- With href it is one link, named for the brand and the product
- A product named for the brand shows the name once and is named once
- With no drawn logo, the stand-in's symbol stands beside the brand's name in words, never the stand-in's PRODUCT
- The keyboard reaches it and it shows the system's outline
- A long name is cut with an ellipsis and stays inside the rail
- The name is never larger than the mark
- On a touch screen the link is 40px tall at least
