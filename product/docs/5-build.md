# Building it

Every Jiffi product ships on the same stack: Next.js (App Router), Tailwind CSS 4 and shadcn/ui on Radix, in TypeScript strict. The `starter/` folder in this system is that stack already dressed in these tokens, with the shell, the command menu and the page patterns built. Start from it, don't restyle shadcn by hand, and never hard-code a colour, radius or shadow the tokens already name.

## Versions

Tested together in October 2026: Next.js 16.4 (with Cache Components and Partial Prefetching on), React 19.3, Tailwind CSS 4.3, shadcn 4.21 (Radix base, Vega preset), radix-ui 1.8, cmdk 1.1, next-themes 0.4, sonner 2, lucide-react 1.56, recharts 3, tw-animate-css 1.4 and `cn` 0.4. Newer minors are fine; read the Next.js docs in `node_modules/next/dist/docs/` before using an API you remember from an older version.

## Start a product

1. Create the app:
   `npx shadcn@4.21.4 create --template next --base radix --preset vega --name <product> --pointer --no-monorepo --yes`
   Then turn on Cache Components and Partial Prefetching in `next.config.ts`: `cacheComponents: true, partialPrefetching: true`. Navigations then show the next page's frame straight away while its data streams in. The starter is built for them (and still builds with them off).
2. Add the components the starter dresses (`command` brings `input-group` and cmdk with it):
   `npx shadcn@4.21.4 add alert avatar badge card chart checkbox command dialog dropdown-menu field input kbd label progress select separator sheet sidebar skeleton sonner switch table tabs textarea tooltip --yes --overwrite`
3. Copy everything in `starter/` over the app. It replaces `app/globals.css`, `app/layout.tsx`, the components above and `hooks/use-mobile.ts`, and adds the Jiffi composites, the page-level states and `tools/build_globals.py`.
4. Copy `fonts/Satoshi-Variable.woff2` and `fonts/Simula-Book.woff2` from this system into `app/fonts/`. Simula is licensed to Jiffi for Jiffi work only.
5. Copy the character stills you use from the Characters asset group into `public/characters/`, names unchanged (`components/jiffi/empty-state.tsx` lists the eight it maps to poses), and `clarity-calm-64.png` from App icons for the favicon.
6. Delete the template's `app/page.tsx`. Pages go in a route group whose layout holds the shell, `app/(app)/layout.tsx`, so the rail stays mounted between pages; sign-in and anything else without the rail lives outside the group.
7. Set the product's name in `lib/product.ts`. Keep the title template in the root layout: a template in a route group's layout misses the page beside it and the 404.
8. `npm run build` and `npx eslint .` should pass with no changes, and `next dev` should show no warnings.

`starter/examples/` is a small working product, Wingmait, to copy from: Home (`app/(app)/page.tsx`), Timesheets (a records page), one timesheet (a record), Invoices (a source that is down), Settings, Help and a Kit page with every control. Copy its `app/(app)`, `components` and `lib` folders into the app to run it. That whole sequence was run on a fresh project to write this page.

## What is in the starter

| File | What it does |
| --- | --- |
| `app/globals.css` | Generated from `tokens.json`: light and dark tokens, shadcn's variables pointed at them, a Tailwind theme with only Jiffi colours, radii, shadows and fonts, the `type-*` utilities, base styles and the Windows High Contrast rules |
| `tools/build_globals.py` | Regenerates `globals.css` from a newer `tokens.json`: `python3 tools/build_globals.py tokens.json app/globals.css` |
| `app/fonts.ts` | Satoshi (variable, upright) and Simula Book through `next/font/local` |
| `app/layout.tsx` | `lang="en-AU"`, light by default, tooltips, toasts and focus on route change |
| `app/loading.tsx`, `error.tsx`, `not-found.tsx` | The page-level states in the product's words, each a `main` with one `h1`; loading waits 800ms before it shows |
| `components/ui/*` | The 27 shadcn components from steps 1 and 2, patched to the tokens where they needed it (see below) |
| `components/jiffi/app-shell.tsx` | The shell: skip link, the floating navy rail with counts that read as words, the phone drawer with its own close button, a top bar with the menu button under 1024px, `<main id="main">`, the command menu on ⌘K, and `useAppShell()` |
| `components/jiffi/command-menu.tsx` | Jump to, Actions and Ask, with a live count of results; AppShell renders it |
| `components/jiffi/page-header.tsx` | Breadcrumbs, the Simula title, meta badges, actions, `primaryAction` (in a bar at the foot on phones), tabs |
| `components/jiffi/breadcrumbs.tsx` | The way back up, from two levels deep |
| `components/jiffi/filter-chip.tsx` | The pill toggle for filters, with a count and the yellow "needs you" count |
| `components/jiffi/ask-bar.tsx` | Home's question box for the assistant (AppShell's `onAsk`); hidden when there is none |
| `components/jiffi/metric-card.tsx` | `MetricCard` and `Delta` with the judgement in words |
| `components/jiffi/chart-figure.tsx` | A chart's frame: its heading, the takeaway in words, the chart, and a hidden table of the same numbers |
| `components/jiffi/empty-state.tsx` | Character, title, body, actions |
| `components/jiffi/error-summary.tsx` | The summary that takes focus after a failed save |
| `components/jiffi/sample-badge.tsx` | Real or labelled |
| `components/jiffi/wordmark.tsx` | The wordmark from the brand files, drawn in the text colour around it |
| `components/jiffi/route-focus.tsx` | Moves focus to `main` after client navigation |
| `hooks/use-mobile.ts` | The drawer threshold, 1024px, as in the design system |
| `hooks/use-shortcuts.ts` | Whether single-key shortcuts are on; people turn them off in Settings, and anything bound to a single key ("/") checks it first |
| `lib/format.ts` | `formatNumber`, identical output to `Jiffi.formatNumber` |
| `lib/product.ts` | The product's name, set once. The title template in `app/layout.tsx` reads it, so every tab says "Timesheets · Wingmait", the home page and the 404 included |
| `public/brand/` | The white and navy wordmarks as files with a tight viewBox, for places that need an image (emails, Open Graph) |

## Tokens in Tailwind

- **Colours are roles:** `bg-canvas`, `bg-surface`, `bg-surface-sunken`, `text-text`, `text-text-muted`, `text-text-subtle`, `border-line`, `border-line-control`, `bg-primary text-on-primary`, `bg-success-surface text-success`, `bg-highlight text-on-highlight`, `bg-rail`. shadcn's names (`bg-background`, `text-muted-foreground`, `bg-popover`) point at the same tokens, so copied examples still land on brand.
- **No brand colours as utilities.** `brand-*`, `white` and `black` are not in the theme, so `text-brand-blue` (2.75:1 on white) can't be written. They stay CSS variables for the few places that need the exact brand value.
- **Type:** `type-title` (Simula 26), `type-display` (Simula 36), `type-hero` (Simula 48), `type-heading-lg`, `type-heading`, `type-heading-sm`, `type-kpi`, `type-kpi-sm`, `type-body-lg`, `type-body`, `type-label`, `type-meta`, `type-caption`, `type-eyebrow`. Use these instead of stacking `text-sm font-medium leading-5`.
- **Line length:** `max-w-measure` on prose (about 70 characters). Not `max-w-prose`: Tailwind's 65ch runs past 100 characters of Satoshi.
- **Radii:** `rounded-xs`, `rounded-sm` (badges), `rounded-control` (inputs, menu items), `rounded-md` (cards), `rounded-lg` (rail, dialogs), `rounded-xl` (sign-in), `rounded-full` (buttons, chips, switches, avatars only).
- **Shadows** switch with the theme: `shadow-sm` is navy-tinted in light and deeper in dark, from the same class.
- **Dark mode** follows `.dark` (next-themes) or `data-theme="dark"`, so a design-system canvas and the product agree.
- **Touch:** `pointer-coarse:` sizes up controls on touch screens: buttons and inputs from 36 to 44px (small ones to 40, large to 48), chips and tabs to 40, inputs to 16px text so iOS never zooms, and 44px hit areas on checkboxes, switches and the toast's Undo. Nothing you press on a touch screen is under 40px; links in a sentence or a breadcrumb trail keep the 24px minimum.
- **Focus:** `outline-none focus-visible:outline-hidden` plus `focus-visible:ring-2 ring-ring ring-offset-2`. Tailwind's `outline-hidden` draws a transparent outline only in forced colours, which Windows High Contrast paints; keep it off at rest (`outline-none`) or every control wears a box there. Inputs show a 2px edge instead of a ring. `globals.css` ends with a forced-colours block that outlines focus, the current page, the open tab, selected rows, pressed chips and the menu item in hand.
- **Loading:** `appear-late` holds a skeleton back for 800ms, so a fast page never flashes one.

## What the patches change

| Component | Change | Why |
| --- | --- | --- |
| button | Pills; variants `default` (primary), `outline`/`secondary`, `ghost`, `brand`, `destructive`, `destructive-solid`, `link`; `loading` keeps focus (`aria-disabled`) and ignores presses; pointer cursor; touch sizes; a client component | One primary per view; a loading button must block a second press without dropping keyboard focus |
| badge | Gentle corners, Jiffi tones, `dot` | Badges are read, not pressed |
| avatar | Initials in bold on a tag tint, in the strong text colour, sized to the circle | Same as Avatar |
| kbd | The design system's key: a hairline with a heavier bottom edge, 11px medium; `variant="rail"` on the rail; the command menu's shortcuts use it | One key style everywhere, and no hand-styled `kbd` in product code |
| alert | Jiffi tones; only danger and warning interrupt (`role="alert"`); pass `role="status"` for one that is already there when the page loads, like a source that is down. `AlertAction` is part of the grid: under the text on phones, to its right from 640px | The rest should not cut into what people are hearing, and old news shouldn't either. shadcn's action floats over the text once it is wider than an icon |
| card | `rounded-md`, hairline, `shadow-sm`; `CardTitle` is an `h2` (`as` for h3, h4) | A real outline under the page's `h1` |
| input, textarea, select | `rounded-control`, `bg-surface`, `line-control` border, a 2px focus edge (border plus a 1px ring), a danger edge that stays danger when focused; 44px and 16px text on touch | 3:1 borders and a focus edge that holds 3:1; no zoom on iPhone |
| checkbox, switch | 18px box, 1.5px border; off track in `line-control`; 44px hit area on touch | The off state has to be visible |
| label, field | Label in `text-strong`; errors in `text-danger` without turning the whole field red; 13px hints | The label stays readable when there is an error |
| tabs | Underline by default: a full-width row on a hairline, 40px tall, tabs 20px apart and flush with the title, a primary underline on the hairline; focus drawn inside the tab (the row scrolls sideways); the panel has its own focus ring | A grey pill list reads as a segmented control |
| dialog, sheet | Navy scrim, `rounded-lg`, `shadow-xl`, sheet inset 12px like the rail; on phones a dialog rises from the bottom, full width, buttons stacked in reading order | Same material as the design system, within reach of a thumb |
| dropdown-menu, select content | `shadow-lg`, `rounded-control` items 36px tall (44 on touch); the item in hand gets the hover tint and a control edge, with a 2px focus ring from the keyboard; destructive items in danger text. Give `SelectContent` an `aria-labelledby` with the label's id so the open list is named | Same as Menu and Select |
| command, input-group | The 56px search row with a 2px focus edge, eyebrow group labels, the active result in the hover tint with a control edge, a foot of key hints; focus goes back to where it was on close | Same as CommandMenu |
| tooltip | `surface-inverse`, 12px medium | Same as Tooltip |
| sonner | Toasts in the Toast style, bottom centre and above the phone action bar; a visible focus ring; Undo 44px on touch; hovering or Alt T pauses them. Sonner names its region "Notifications", so don't give a page section that name | Same as Toast |
| table | Head on `surface-subtle` in the eyebrow style, 48px rows, tabular figures | Same as DataTable |
| progress | Passes `value` to Radix | Upstream dropped it, so screen readers heard an empty bar |
| sidebar | 240px, 72px collapsed, 240px drawer; the drawer is a dialog named Navigation that gives focus back to the menu button; Cmd/Ctrl B ignored while typing; 36px rows (44 on touch); eyebrow group labels; `attention` badge | The rail from the design system |
| skeleton, chart | Token colours | |

## Design system to product

| In the design system | In the product |
| --- | --- |
| Root | `ThemeProvider` in `app/layout.tsx` |
| AppShell, Sidebar, NavGroup, NavItem, ProductLockup | `components/jiffi/app-shell.tsx`, in `app/(app)/layout.tsx` (see `examples/components/demo-shell.tsx`) |
| Logo | `components/jiffi/wordmark.tsx` |
| PageHeader, Breadcrumbs | `components/jiffi/page-header.tsx`, `components/jiffi/breadcrumbs.tsx` |
| Button, IconButton, TextLink, ButtonGroup | `ui/button` (`size="icon"` with an `aria-label` for IconButton, `variant="link"` for TextLink) |
| Field, TextInput, TextArea, Select, Checkbox, Switch | `ui/field`, `ui/input` (or `ui/input-group` for a prefix or suffix), `ui/textarea`, `ui/select`, `ui/checkbox`, `ui/switch` |
| FilterChip | `components/jiffi/filter-chip.tsx` |
| RadioGroup, SegmentedControl | Add `radio-group` and `toggle-group`, then match the cards here: segmented items are pills on a `surface-sunken` track |
| ErrorSummary | `components/jiffi/error-summary.tsx` |
| FileDrop | A `label` drop zone with a hidden file input and a real Button, as the FileDrop card describes |
| Badge, SampleBadge, Tag | `ui/badge`, `components/jiffi/sample-badge.tsx`; Tag is `variant="outline"` with a series-colour dot |
| Avatar, AvatarGroup, Kbd | `ui/avatar` (always with the name nearby), `ui/kbd` (hidden on touch screens with `pointer-coarse:hidden`) |
| MetricCard, Delta | `components/jiffi/metric-card.tsx` |
| DataTable, Pagination, Toolbar | `ui/table`, with `@tanstack/react-table` when it needs sorting and selection; `examples/components/timesheets-view.tsx` shows the toolbar, search and filters in the URL, the naming cell as the row link, row menus and the phone list |
| List, ListRow, DescriptionList, Timeline | Plain `ul`, `dl` and `ol` with the classes from the cards (see `examples/components/waiting-on-you.tsx` and `timesheet-record.tsx`) |
| BarChart, LineChart, HBarChart, ShareBar, Sparkline | `ui/chart` (Recharts) with `var(--chart-1)` to `var(--chart-6)` in fixed order; `accessibilityLayer` on, a visually hidden table, and the Reporting rules. Axis labels are 11px Satoshi Medium in `text-subtle` (Recharts 3 names them `.recharts-cartesian-axis-tick-value`, which `ui/chart` styles); bars are 26px at most (`maxBarSize={26}`) |
| Alert, Banner | `ui/alert` |
| Toast | `ui/sonner`: `toast("3 timesheets approved.", { action: { label: "Undo", onClick }, duration: 8000 })` |
| EmptyState, LoadingState, Skeleton | `components/jiffi/empty-state.tsx`, `loading.tsx` with `appear-late`, `ui/skeleton` |
| Dialog, Sheet, Menu, Tooltip, Tabs | `ui/dialog`, `ui/sheet`, `ui/dropdown-menu`, `ui/tooltip`, `ui/tabs`; a form in a dialog and a confirmation are in `examples/components/timesheet-record.tsx` and `settings-form.tsx` |
| CommandMenu, AskBar | `components/jiffi/command-menu.tsx` (AppShell opens it on ⌘K, with your `actions` and `onAsk`), `components/jiffi/ask-bar.tsx` |
| AIAnswer, AISteps, AIProposal, Source, Thinking | Compose from Card, Badge (`ai`), Button and Avatar as the cards show, and keep the bundle's semantics: the question is the answer's heading; one polite `role="status"` line per answer, in the page from the first render and empty until something changes (the work starting, then the status and the answer's first sentence; never a finished answer loading in), with `aria-busy` on the answer body while it streams and Thinking without its own role inside it. AISteps is a button with `aria-expanded` over an ordered list, each step's state in words, its own polite line for the step that starts, folding itself when a run finishes unless the person toggled it. Follow-ups are ghost buttons in a group named "Ask next". AIProposal's outcome is `role="status"` with `tabIndex={-1}` and takes focus only after a press inside the card (the question, as a focusable heading, takes it when there is nothing to read). After Try again or Stop, move focus to the steps' summary or the question, never let it drop to the body |
| Stepper | Compose from an `ol` as the Stepper card shows |

Where the product has no component yet, the design-system card is the spec: its README says what it must do, and its preview shows how it looks in both themes.

## Rules for the code

- **Server components by default.** Add `"use client"` only to the leaf that needs state or effects. Helpers a server page calls live in `lib/`, never in a client file.
- **Every page exports `metadata` with a title** ("Timesheets"), so the browser tab and the route announcer name it.
- **State people would share lives in the URL:** the tab, filters, search, sort, page and the open record. Read it on the server inside Suspense, keep it in step on the client with `history.replaceState` (Next.js keeps its router in step), as `timesheets-view.tsx` and `timesheet-record.tsx` do.
- **Numbers go through `lib/format.ts`.** Dates and times use `Intl.DateTimeFormat("en-AU", { timeZone })` with the business's own time zone.
- **No raw values.** Colours, radii, shadows, spacing and type come from the tokens, and text sizes from the `type-*` utilities (`type-meta font-medium`, not `text-[13px] leading-[18px]`). Only a component's own file may set a size its card names, like a key's 11px. If a design needs a value the tokens don't have, add it to the design system first.
- **Icons from `lucide-react`**, `aria-hidden` when they sit beside words, an `aria-label` on the button when they stand alone.
- **Images through `next/image`** with their real width and height. Empty and error states load their character straight away; only the sign-in picture gets `preload`.
- **Characters and brand marks** come from this system's asset groups. Never redraw the logo or recolour a character.

## Things that catch people out

- **With Cache Components on**, anything that reads the URL or the request (`params`, `searchParams`, `connection()`, `usePathname`, `useSearchParams`) must sit inside a Suspense boundary, or the build fails or navigations block. The shell already wraps its nav links and `RouteFocus`; give each page that reads the URL a `loading.tsx` or a `<Suspense>` with a skeleton shaped like it (`examples/app/(app)/timesheets/page.tsx`). `next dev` names anything that would block.
- **Dialogs opened without a trigger** (the drawer, the command menu) don't get focus back from Radix on close. The starter's do; copy their `onCloseAutoFocus` if you open one from a shortcut.
- **A record page that streams keeps a 200 when the record is missing.** Once a page has started streaming (a `loading.tsx` or Suspense fallback has shown, which Cache Components makes the norm), `notFound()` can't change the status: people get the not-found page and Next.js adds `noindex`, but monitors and API clients see 200. That's fine for internal tools. Where a real 404 matters, check the record before anything suspends, or in `proxy`, as the Next.js streaming guide shows.
- Radix keeps Tab inside an open menu or select (Escape or a choice closes it), where the design-system Menu closes on Tab. Both are safe from the keyboard; don't add a Tab handler that fights Radix.
- shadcn now imports `cn` from the `cn` package. `lib/utils.ts` re-exports it so `@/lib/utils` still works.
- The theme uses `--color-*: initial`, so Tailwind's default palette is gone. `bg-blue-500` silently does nothing: use a role.
- shadcn's Field stretches its children (`*:w-full`); to size a control inside one, use `max-w-*`.
- Simula has one weight. `font-synthesis: none` is set so the browser never fakes a bold or italic Simula. Never put numbers in Simula (its figures are old-style).
- Satoshi italic is not loaded. Add `Satoshi-VariableItalic.woff2` as a second `localFont` source if a product really needs italics.
- The Sidebar switches to a drawer at 1024px because of `hooks/use-mobile.ts`. If you re-add `sidebar` with shadcn, re-copy the starter's hook and re-apply the patches (or copy the starter's `sidebar.tsx`).
- Next.js doesn't move focus on client navigation. `RouteFocus` in the layout does; keep `<main id="main" tabIndex={-1}>` in the shell.
- In forced colours an SVG keeps its own colour. The Wordmark takes the colour of the text around it, and `globals.css` sets it to the system text colour there, so set its colour on the parent, never on the `svg`.
- Reduced motion keeps fades and drops slides and zooms by zeroing tw-animate-css's translate and scale variables. Don't add movement that bypasses them.
