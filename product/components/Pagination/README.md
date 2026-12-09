# Pagination

The footer of a long table: where you are, in words, with previous and next.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `page` | `number` |  | The current page, from 1. Keep it in the URL. |
| `pageSize` | `number` | `25` | Rows per page. Keep the size the person chose. |
| `total` | `number` |  | Rows across every page. |
| `onPage` | `(page: number) => void` |  | Called with the page to show. |
| `empty` | `string` | `"No results"` | What the count says at zero, such as No jobs match “boiler”. |

## Behaviour

- Previous and Next are buttons: Tab reaches them, Enter or Space moves a page, and focus stays where it was.
- At either end the button stays focusable and says it is unavailable, so focus never drops to the page.
- Where you are is a polite status, "26 to 50 of 312": read out when the page changes, never on load.
- Keep it mounted while a search or filter finds nothing, with `empty` saying so: a status that unmounts says nothing, and comes back silent. DataTable keeps its footer out of sight under the empty state for this.

## Layout

- The count on the left, the buttons at the far end. In a narrow footer the buttons wrap under the count, still at the end.
- 40px targets on a touch screen, 8px apart.

## Copy

- "1 to 25 of 312", in the formatter's numbers. "No results" at zero, or what `empty` says: "No jobs match “boiler”".

## Rules

- No buttons when everything fits on one page.
- Prefer filters and search to deep paging. Keep the page size the person chose, and keep the page in the URL.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div class="max-w-2xl rounded-md border border-line bg-surface-subtle px-4 py-3"><x-import component-from-global-scope="Jiffi.Pagination" page="{{tablePage}}" total="{{t312}}" on-page="{{setTablePage}}"></x-import></div>
```

## Scripted checks

- By keyboard: Tab reaches Next, Enter moves a page, and focus stays put
- At the last page Next stays focusable, says it is unavailable and does nothing
- It says where you are in words, and shows no buttons it does not need
- On a touch screen the buttons are 40px, 8px apart
- In a narrow footer the buttons wrap under the count and stay inside it
