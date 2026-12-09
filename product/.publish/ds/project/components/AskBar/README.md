# AskBar

Search and ask in one field, on Home: records, people, actions, or a question for the assistant.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Search or ask"` | On Home, what can be found, in the product's words. It is a hint, not the field's name. |
| `label` | `string` |  | The field's accessible name. The placeholder by default. |
| `action` | `string` | `"Ask"` | The button's label. |
| `shortcut` | `boolean` | `true` | Shows the key and lets Cmd K (Ctrl K off Apple devices) focus the field, even from another field. |
| `onAsk` | `(question: string) => void` |  | Called with the question on Enter or Ask. The field then empties. |
| `defaultValue` | `string` |  | The question already typed. |
| `children` | `ReactNode` |  | The answers, oldest first. The bar and the answers share one column no wider than 880px, newest last, and focus moves to each new answer. |

## Behaviour

- A search landmark holding a field named by its label (the placeholder by default) and the Ask button.
- Enter asks and Shift+Enter adds a line, and the field grows with its lines. The Enter that finishes a word in an input method never asks.
- Cmd K, or Ctrl K off Apple devices, focuses the field from anywhere, even another field, and is announced as its keyboard shortcut. Behind an open modal it does nothing.
- After Ask, or a follow-up in an answer under it, focus moves to the new answer's question. An empty Ask asks nothing and leaves focus in the field.

## Layout

- The large control: 44px, and 48px with 16px text on a touch screen, growing to six lines. The answers follow under it in the same column, newest last.

## States

- Empty, with the key shown; typing, with the key hidden and Ask ready; asking, as the answer takes over.

## Copy

- On Home the placeholder says what can be found, in the product's words. Ask is the button, in the brand's moment.

## Rules

- One per product, on Home. Everywhere else the same thing opens from the rail's search or the command menu.
- Once there are answers, the bar and the answers share one column no wider than 880px, newest answer last.

## Accepted

- Questions run long, so the field is a textarea, where Enter asks and Shift+Enter adds a line, rather than a one-line search input.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.AskBar" placeholder="Search [clients], [invoices] and [jobs], or ask" on-ask="{{noop}}"></x-import>
```

## Scripted checks

- Enter asks and Shift+Enter adds a line
- After Ask, focus moves to the new answer's question, newest last
- The Enter that finishes a word in an input method never asks
- An empty Ask asks nothing and leaves focus in the field
- Cmd K, or Ctrl K, focuses the field from anywhere, even another field
- It sits in a search landmark, named, with its key advertised and announced
- 44px on a desktop, growing as lines are added
- Opened inside something hidden, the field keeps its height when it is shown
- 48px with 16px text on a touch screen
- Focus draws the 2px edge, and the edge holds 3:1, in both themes
