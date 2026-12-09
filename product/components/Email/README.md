# Email

The system's layout for product emails: the lockup, one heading, the body, one action and the footer.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `heading` | `string` |  | What happened, as the email's one heading: [14] timesheets need your approval. |
| `body` | `string \| string[]` |  | A paragraph, or several. Plain text. |
| `action` | `{ label: string; href: string }` |  | The one primary action, verb first. A link, because it goes somewhere. |
| `preheader` | `string` |  | The line inboxes show after the subject. Hidden in the email itself. |
| `footer` | `Array<string \| { label: string; href: string }>` |  | Small print under the card: why they got it, a settings link, who sent it. |
| `product` | `string` |  | The product's name in the lockup. The name in lib/product.ts by default. A product named for the brand shows the mark alone. |
| `logoSrc` | `string` |  | The logo as a hosted image, for sending: a PNG of the wordmark from public/brand/. Without it the mark is drawn inline, which a board and Apple Mail show and Gmail does not. |
| `scheme` | `"light" \| "dark"` | `"light"` | Shows how a mail app in light or dark mode draws it. A sent email carries both. |
| `headingLevel` | `1 \| 2 \| 3 \| 4` | `1` | The heading's level on a board. In a sent email it is always the one h1. |

## Behaviour

- Mail clients honour no stylesheet the email cannot carry and no custom property, so every colour, size and corner is written inline as its value, read from the system's tokens. The board shows the very markup that is sent.
- Layout tables carry role="presentation". The button is a link, because it goes somewhere. Only http, https and mailto addresses reach the markup.
- Email.html() wraps the body in a document: the language, the character set, color-scheme for light and dark, and a stylesheet that mail apps which honour it use for dark mode and a 24px inset on a phone. Email.text() is its plain-text part.

## Layout

- Up to 600px wide and fluid below it: the lockup, then a card holding the heading, the body and the action, then the footer under it. Reading order matches the layout.
- Reading sizes: the body at body-lg (16px on 24px), the heading at heading-lg, the footer at meta. The button is the action's pill, 16px, 48px tall.
- The footer's lines stop at 480px, about 70 characters at meta: small print that must be set in full, such as a sender's address or an acknowledgement, still reads at a measure.

## States

- Light and dark. With or without an action. An email has no state of its own: it is static.

## Copy

- The heading says what happened or what is waiting: [14] timesheets need your approval. The subject line says the same in fewer words (3 jobs need you).
- One action, verb first: Review timesheets. The footer says why the person got it, and where to change that.

## Rules

- One primary action per email. Anything more is a link in the body.
- Send logoSrc: Gmail and Outlook draw no inline SVG. Check each email in light and dark mail apps before it ships.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Email" heading="[14] timesheets need your approval" body="{{emailBody}}" action="{{emailAction}}" preheader="[14] timesheets from last week are waiting on you." footer="{{emailFooter}}" scheme="{{theme}}" heading-level="{{h3}}"></x-import>
```

## Scripted checks

- A product named for the brand is the mark alone, in the email and its plain text; another product keeps its name
- Layout tables carry no table meaning, and every style is inline: no stylesheet, no class style, no custom property
- The colours are the system's own values, written in, in both schemes
- One action, a link labelled verb first, in the primary at 3:1 against the card, its label at 4.5:1, in both themes
- Reading text holds 4.5:1 on its ground, in both themes
- The footer's lines stop at 480px, so long small print keeps a measure
- A brand with a one ink and no logo of its own for dark grounds sends its one ink to dark mail, in one colour, never its light-ground colours
- The lockup leads, named as ProductLockup names it, then the heading, the body, the action and the footer, in reading order
- Email.html() is a whole document for mail clients, and Email.text() carries the same words with each link written out
- Only http, https and mailto addresses reach the markup
- On a touch screen the action is a 44px target, and forced colours keep its edge
- On a phone it stays inside its width, with nothing running past the edge
