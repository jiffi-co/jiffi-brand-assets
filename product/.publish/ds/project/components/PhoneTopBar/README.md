# PhoneTopBar

The top bar under 1024px of shell: the menu button and the lockup, or Back and the screen's title.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` |  | The screen's title, for a detail screen. One line, cut with an ellipsis; the page's heading below carries it whole. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` |  | Makes the title a heading at this level, for a task screen with no page header below it: 1 when it is the page's one h1, which takes heading-lg so the page keeps a hierarchy. A paragraph without it. |
| `back` | `{ href: string, label: string }` |  | Back to the screen above, where label names it: [Invoices]. Read as Back to [Invoices]. |
| `onMenu` | `() => void` |  | Shows the menu button, which opens the navigation drawer. AppShell passes it. |
| `menuExpanded` | `boolean` | `false` | Whether the drawer the menu button opens is open. |
| `menuRef` | `Ref<HTMLButtonElement>` |  | The menu button, so focus can come back to it when the drawer closes. |
| `menuCount` | `number` | `inside AppShell, the rail's needs-you counts, summed` | Work behind the menu that needs the reader, shown on the menu button and read in its name. Zero shows nothing. |
| `product` | `string` | `the name in lib/product.ts` | The product's name for the lockup, shown when there is no title. |
| `home` | `string` |  | Where the lockup links. Without it the lockup is not a link. |
| `actions` | `ReactNode` |  | Icon buttons at the far end, one or two. Built in the board's script on a canvas. |

## Behaviour

- The menu button is named Open navigation, says it opens a dialog (aria-haspopup="dialog") and whether it is open (aria-expanded). It has no tooltip: one left open as the drawer takes focus would hold the drawer's first Escape.
- The rail's needs-you counts ride on the menu button, because under 1024px the rail is behind it: inside AppShell the button shows their sum on a highlight chip at its corner and is named Open navigation, 5 need you. Counts that wait on others stay in the drawer. On a phone those counts once vanished, and the menu showed nothing.
- Back is a link named Back to [the screen above], through the system's link. From the focus model: after it navigates, focus moves to the new screen's main.

## Layout

- 56px tall on the rail's own colours, with a hairline under it: under 1024px of shell it does the rail's job. The menu button and Back are 36px, 44px on a touch screen.
- The lockup takes the logo made for the rail's ground, from the rail's tone in each theme, as the rail's does, so a direction whose class recolours the rail moves the mark with it.
- A title takes one line and is cut with an ellipsis. It repeats the page's heading, which carries it whole, so nothing is lost; give the screen a PageHeader under it.

## Rules

- From AppShell: under 1024px, list and detail become two screens. The list's bar holds the menu button and the lockup; a detail screen's bar holds Back and its title, with AppShell's topBar.
- One or two actions at most at the far end, each an IconButton.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="width: 390px;" class="outline outline-line"><x-import component-from-global-scope="Jiffi.PhoneTopBar" product="[Front desk]" home="#home" on-menu="{{openMenu}}" menu-expanded="{{menuOpen}}"></x-import></div>
```

## Scripted checks

- The bar's lockup draws the logo made for the rail's ground, and a direction's class moves it with the rail, in both themes
- The lockup's mark shows on the rail: some ink of it stands 3:1 from the rail, in both themes
- The menu button is named Open navigation, says it opens a dialog, and says whether it is open
- Work behind the menu that needs you shows on the menu button, on a highlight chip, and is read in its name
- The lockup is one link, named for the brand and the product
- On a task screen the title is a heading at the level asked, and a paragraph otherwise
- Back is a link named Back to the screen above, with its href
- A long title is cut on one line with an ellipsis, and its text stays whole
- An action passed in reads on the bar, on any rail, in both themes
- On a touch screen the menu button and Back are 44px
- Focus on the bar is drawn in rail-focus, in both themes
