# TextLink

An underlined inline link in the link colour.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `href` | `string` |  | Where it goes. It renders through the product's link component, so the starter gets client navigation. |
| `icon` | `IconName` |  | An icon before the text, such as ArrowLeft for a way back. |
| `iconRight` | `IconName` |  | An icon after the text, such as ArrowRight, or ExternalLink for another site. |
| `target` | `string` |  | _blank opens a new tab: screen readers hear that it does, and rel gets noopener. |
| `standalone` | `boolean` | `false` | On its own, not in a sentence: a card's See all, Forgot your password?. Its tap area grows to 40px on touch, looking no different. |

## Behaviour

- A real link: Enter follows it, and screen readers hear its text and that it is a link.
- With target _blank it adds "(opens in a new tab)" for screen readers and sets rel to noopener noreferrer.
- Icons are decoration and hidden from screen readers. The text carries the meaning.

## Layout

- It flows inside a sentence and wraps with it. Vertical padding gives every link a 24px target without moving the line it sits on.
- A standalone link (a card's See all, Forgot your password?) is pressable like any control, so on touch its tap area is 40px, centred on it. In a sentence it stays 24px, so it never reaches over the lines beside it.

## Rules

- The text says where it goes and is unique on the page, never here or more.
- Links navigate and buttons act, so Try again is a Button, even inside an alert.
- Underlined at rest, always: colour alone never marks a link.
- Its colour and underline are fixed. Neither a className nor a canvas board's base styles can turn it back into plain text.

## Review

- Links in a sentence or a breadcrumb trail need a 24px target everywhere (section 2.5): it is measured inside a sentence, on a desktop and on touch.
- A standalone See all and Forgot your password? were 26 to 28px on touch (a pilot's round 1): standalone grows the tap area to 40px.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<p style="margin: 0; max-width: 34em;">Invoices sent after 5 pm go out the next morning. Read <x-import component-from-global-scope="Jiffi.TextLink" href="#how-sending-works">how sending works</x-import> for the full schedule.</p>
```

## Scripted checks

- A real link, named by its text, that Enter follows
- Every link has a 24px target, in a sentence too
- Links keep a 24px target on touch
- On touch a standalone link takes a 40px tap, looking no different; a link in a sentence keeps its 24px
- Underlined at rest, in the link colour, in both themes
- A link that opens a new tab says so, and sets rel
- Focus shows the system's outline in the focus colour, in both themes
- A long link wraps inside its sentence instead of overflowing
