# AppShell

The frame of every product: a skip link, the canvas, the rail and the main column.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `sidebar` | `ReactNode` |  | A Sidebar. It is the rail from 1024px, and the drawer's contents under that. Built in the board's script on a canvas. |
| `product` | `string` | `the name in lib/product.ts` | The product's name, for the lockup in the top bar under 1024px. |
| `home` | `string` |  | Where the top bar's lockup links. |
| `navOpen` | `boolean` |  | Controls the drawer, with onNavOpenChange. Leave both out and the menu button opens it. |
| `onNavOpenChange` | `(open: boolean) => void` |  | Called as the drawer opens and closes. |
| `navInline` | `boolean` | `false` | Draws the drawer open in place, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. |
| `topBar` | `ReactNode` |  | Replaces the top bar, for a detail screen: a PhoneTopBar with Back and the screen's title. |
| `tabBar` | `ReactNode` |  | A PhoneTabBar for the foot under 640px. With one, PageHeader's primary stays in the header. |
| `mainId` | `string` | `"main"` | The main region's id, which the skip link and route focus target. One per page. |
| `children` | `ReactNode` |  | A PageHeader, then panes and cards. The column scrolls; the rail stays put. |

## Layouts

| Width of the shell | What it shows |
| --- | --- |
| 1280px and up | The full rail, with the product lockup, labels and counts. It meets the window edge, or floats 8px in when the brand's shell is floating |
| 1024 to 1279px | The rail as 72px of icons, each label a tooltip on hover and keyboard focus |
| 640 to 1023px | The rail becomes a drawer from the left, behind a top bar that carries the menu button and the product lockup |
| Under 640px | The phone layout: the top bar and the drawer, with a tab bar or the page's primary at the foot |

## Behaviour

- Skip to content comes first and takes focus to main.
- The drawer is a dialog named Navigation. It takes focus as it opens, on its Close navigation button, and keeps it: Tab and Shift Tab stay inside, and the page behind is hidden from screen readers. Escape, the close button and a tap on the scrim close it at once, and focus is back on the menu button the moment it closes.
- Choosing a destination in the drawer closes it, and focus lands on main, where a route change puts it: never on the menu button or the page body. In the product, RouteFocus moves focus to main after every client navigation, so main keeps its id and takes focus from script only.
- Under 1024px the rail's needs-you counts ride on the menu button, summed on a highlight chip and read in its name (Open navigation, 5 need you), in AppShell's own top bar or a PhoneTopBar passed as topBar. Only the rail reports them, so the open drawer does not count them twice. On a phone they once vanished behind the menu.
- On a phone, PageHeader's primary moves to a bar at the foot, unless a tab bar has that place. The bars sit outside the scrolling column, so neither can hide whatever has focus.
- The drawer serves every width under 1024px, so moving between the phone layout and the one above it leaves it open. Widening the shell to 1024px or more closes it, and focus goes to main, since the menu button goes with the top bar. The open drawer takes the theme of the shell it opened from.

## Layout

- It measures itself, not the window, so a board, a split view and a browser tab of the same width match: the look switches by container queries, which the server and a canvas draw before any script runs.
- The rail stays put and the main column scrolls. The column's padding steps down with the shell: 32px, then 24px under 1280px, then 16px on a phone.
- The drawer comes in from the left in the rail's form, against the edge or 8px in when the rail floats, up to 320px wide. Under reduced motion it fades in without sliding.

## Rules

- Pages go in a route group whose layout holds the shell, so the rail stays mounted between pages.
- On a phone the foot belongs to the tab bar or to the page's primary, never both: decide per product.

## Review

- There was no working phone layout, the only P0 in round 1.
- The drawer dropped focus and let it escape behind (round 2).
- An invisible tooltip swallowed Escape in the drawer, and the action bar could hide focus (round 3).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div data-shell="full" class="shrink-0 overflow-hidden outline outline-line" style="width: 1440px; height: 900px;"><x-import component-from-global-scope="Jiffi.AppShell" style="display: block; height: 100%;" class="h-full" main-id="main-1440" sidebar="{{ui.sidebar}}" product="[Front desk]" home="#home" >
<x-import component-from-global-scope="Jiffi.PageHeader" title="Approvals" description="Timesheets, refunds and leave waiting on you, oldest first." heading-level="{{h2}}" meta="{{ui.meta}}" actions="{{ui.actions}}" primary="{{ui.primary}}">
<x-import component-from-global-scope="Jiffi.Tabs" label="Approval queues" tabs="{{queues}}"></x-import>
</x-import>
<ul class="mt-6 overflow-hidden rounded-md border border-line bg-surface shadow-xs"><li class="flex items-center gap-4 px-4 py-3"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-1" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Priya Nair]</a><span class="type-meta text-text-muted">Timesheet, 38.5 hours</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 2 days</span></li><li class="flex items-center gap-4 px-4 py-3 border-t border-line"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-2" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Tom Becker]</a><span class="type-meta text-text-muted">Refund, [$120.00]</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 1 day</span></li><li class="flex items-center gap-4 px-4 py-3 border-t border-line"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-3" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Ana Silva]</a><span class="type-meta text-text-muted">Timesheet, 41 hours</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 4 hours</span></li><li class="flex items-center gap-4 px-4 py-3 border-t border-line"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-4" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Leo Martin]</a><span class="type-meta text-text-muted">Leave, 3 days in [December]</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 4 hours</span></li><li class="flex items-center gap-4 px-4 py-3 border-t border-line"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-5" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Grace Kim]</a><span class="type-meta text-text-muted">Timesheet, 22 hours</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 2 hours</span></li><li class="flex items-center gap-4 px-4 py-3 border-t border-line"><div class="flex min-w-0 flex-1 flex-col"><a href="#main-1440-6" class="self-start rounded-xs type-label text-text-strong underline-offset-4 hover:underline">[Omar Haddad]</a><span class="type-meta text-text-muted">Refund, [$64.50]</span></div><span class="shrink-0 type-meta text-text-muted">Waiting 1 hour</span></li></ul>
</x-import></div>
```

## Scripted checks

- Four layouts by the shell's own width: the full rail at 1440, icons at 1100, a drawer behind a top bar at 820, the phone at 390 (round 1)
- Nothing in main escapes it: words for screen readers deep in a long page stay in main's scroll, so the shell never holds more than it shows
- At 1100 every icon on the rail shows its words as a tooltip on keyboard focus, and keeps them in its name
- Skip to content comes first, and takes focus to main
- At 820 the top bar carries the menu button and the lockup, and the menu button opens the drawer from the keyboard, with focus on its close button
- At 820 the drawer keeps focus: Tab and Shift Tab stay inside, and the page behind is hidden from screen readers (round 2)
- At 820 Escape closes the drawer at once, and so does its close button, each with focus back on the menu button
- At 820 choosing a destination in the drawer closes it, and focus lands on main, never the page body
- At 820 the primary stays in the header: the bar at the foot belongs to the phone layout
- Widening the shell to 1024px or more closes the drawer, and focus goes to main, never the page body
- At 390 the menu button opens the drawer from the keyboard, and the drawer takes focus on its close button
- At 390 the menu button carries the rail's needs-you counts, summed, and the open drawer does not count them twice
- The drawer keeps focus: Tab and Shift Tab stay inside, and the page behind is hidden from screen readers (round 2)
- The drawer's first Escape closes it at once, with no tooltip inside to hold it, and focus is back on the menu button (round 3)
- The close button closes the drawer, and focus is back on the menu button
- Choosing a destination in the drawer closes it, and focus lands on main, never the page body
- Widening from the phone to 820 leaves the drawer open, with focus inside it: both layouts use it
- A tap on the scrim closes the drawer, and focus is back on the menu button
- On a touch screen the menu button and the drawer's close button are 44px
- The open drawer takes the theme of the shell it opened from
- Under reduced motion the drawer fades in without sliding
- With motion, the drawer slides in from the left
- On a phone the primary moves to the bar at the foot, and nothing that takes focus in main hides behind it (round 3)
- With a tab bar at the foot, the primary stays in the header
- In the phone layout controls take the touch sizes with a mouse too, and a wide shell keeps the desktop sizes
- The drawer drawn for a design takes no Escape and adds no tab stop or focus guard
- main is the one region route focus moves to: a unique id, focusable from script only
- In forced colours the current page in the rail stays outlined
