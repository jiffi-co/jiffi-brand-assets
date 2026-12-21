The Jiffi SaaS template is the starting point for every internal Jiffi product: ops consoles and business dashboards (Wingmait), award and payroll tools, client portals, setup apps, AI assistants and admin screens. It turns the Jiffi brand (navy, cornflower blue, a yellow highlight, Simula and Satoshi, Chaos and Clarity) into a calm, clear interface people can work in all day. The work is the loudest thing on screen. The brand shows up in a few deliberate places: the navy rail, the page title, the yellow highlight, and the characters in empty, loading, done and error moments.

Start every new product from these tokens and components. Add something new only when the template has no way to say it, and add it here first so the next product gets it too. Every component and screen here has been through two quality gates, impeccable (craft, critique, hardening, copy) and ui-ux-pro-max (accessibility, interaction, forms, navigation, charts), and every new one goes through them too. The deeper sections follow this page: Writing for the product, Screen patterns, Reporting and data, Chaos and Clarity in the product, Building it, Quality gates, Brief for build agents, Definition of done, and From brand book to product.

## Principles

1. **Radical clarity.** Every screen answers three questions in this order: what is happening, what it means, what to do next. If a screen needs a walkthrough, it is not finished.
2. **Name the state, then the next step.** Status copy is literal (the state, then the consequence). Errors say which system failed and how to fix it. This is the brand's reality check, applied to UI.
3. **One primary action per view.** Navy (blue in dark) means "this is what the page is for". Everything else is secondary or ghost.
4. **People stay on the hook.** The assistant drafts, summarises and suggests. A person approves, sends and deletes. Nothing leaves a Jiffi product without someone pressing a button.
5. **Personality is earned.** Warmth lives in greetings, empty states, first runs and finishes. Working screens are quiet. Never a joke in an error, a confirmation or anything about money.
6. **Real or labelled.** Live figures, or the Sample data badge. We never show invented numbers as if they were real.

## Content fundamentals

Write like a sharp colleague who knows the system and respects your time: plain, warm, direct, a little dry. Short sentences, present tense, "you" for the reader, "we" only for Jiffi as a company. Australian English (colour, organise, licence, analyse, centre). Full rules and examples: Writing for the product.

- **Sentence case everywhere**: buttons, tabs, headings, nav, badges ("Needs you", "Save draft"). Uppercase only in the `eyebrow` style: table heads, rail groups and menu groups. Never a small label above a heading.
- **Buttons are one to three words, verb first**: Approve, Log time, Invite someone, Delete 3 invoices. Never Submit, OK or Click here.
- **Status copy is literal**: "Snoozed until Monday, 9:00 am." "Xero is not responding. Invoices below are from 9:42 am." Never "Something went wrong", never blame the person.
- **Say who will see it**: "Only finance can see this." "The client is not emailed."
- **Empty states say what is empty and what to do**: "All caught up. Nothing is waiting on you." "No invoices match these filters." with Clear filters.
- **Name the thing doing the work**: "the assistant", "Deputy", "Xero", never "the system".
- **No em dashes, ever.** Use commas, full stops or brackets. No exclamation marks, no emoji, no hype. None of the brand's banned words (leverage, synergy, holistic, ecosystem, utilise, facilitate, seamless, robust, best-in-class, deep dive, touch base, circle back, move the needle).
- **Numbers are digits in UI** (3 waiting, not three). Dates read "15 March 2026" in prose and "15 Mar" in tables; times read "9:00 am". Money is exact in tables ("$36,120", "$2,490.50" when there are cents) and compact on cards and axes ("$36K"). Hours read "37.75 h"; a change in a rate reads "3 pts".

## Visual foundations

### Material hierarchy

Everything is canvas, then rail and panes, then cards, then controls.

1. **Canvas.** `canvas` (brand off-white in light, brand navy in dark) behind everything.
2. **Rail.** The inset navy sidebar (`rail`, `radius-lg`, `shadow-md`, 240px, 12px from the canvas edges). It is the brand's professional mode inside the product: `rail-text` (Blue Tint 3) on navy, white for the selected item and the product name. Only `rail-*` tokens and the yellow count live on it.
3. **Panes and cards.** `surface` with a `line` hairline and `shadow-sm`, `radius-md` corners for cards and `radius-lg` for panes, 12px apart (`space-3`). Table heads, list panes and card footers sit on `surface-subtle`.
4. **Controls.** Inputs on `surface` with a `line-control` border; buttons are pills; floating things (menus, dialogs, sheets) are `surface-raised` with `shadow-lg` or `shadow-xl`.

### Colour

- Use role tokens in UI, never `brand-*` directly. `brand-*` tokens are the brand book's exact values and exist so the roles can alias them.
- `primary` is brand navy in light and brand blue in dark, always with `on-primary` text. One per view.
- **Jiffi Blue is never text and never carries white text on light grounds** (2.75:1). It is the `brand` button (with navy text), `selected-line`, chart `series-1` and illustration fill. Links use `link`.
- **Yellow is never text, in any theme.** It is `highlight`: counts that need you (rail, tabs, filter chips), the Needs you badge, search matches, selected text, and the dark-theme focus ring. Warnings are amber, so yellow only ever means "look here".
- Text: `text-strong` for titles and figures, `text` for body, `text-muted` for supporting copy, `text-subtle` for meta and placeholders. Nothing quieter than `text-subtle`.
- Lines: `line` for hairlines, `line-strong` for secondary-button and table edges, `line-control` (3:1) for inputs.
- Selection: `selected` for selected rows, `selected-strong` with `selected-line` for the one item open beside a list.
- There are two themes. Light is the default. Dark (navy canvas, blue primary, yellow focus) is a full theme, not a per-screen choice.

### Status

`success`, `warning`, `danger`, `info` and `ai` each have a text colour (on `surface` and its own `-surface`), a `-surface` fill, a `-solid` for dots and fills, and a `-line` for edges. Status always comes with a word or an icon; colour never carries it alone. `ai` marks what the assistant made or suggested. Records use Badge (a tinted fill); categories people assign use Tag (an outlined label with the category's chart colour as a dot), so the two never look alike.

### Type

- **Simula** (Book, regular weight only) for three things: the page `title` (26px), the Home greeting or a full-page `display` headline (36px), and the sign-in `hero` (48px). One Simula moment per screen. Never bold or italic Simula: set `font-synthesis: none`. Never Simula for numbers (its figures are old-style).
- **Satoshi** for everything else. `body` 14/20 is the default UI size, phones included, because UI text is labels, rows and values rather than reading; `body-lg` 16/24 is for reading (assistant answers, notes, articles) at every width; `label` (500) for buttons, fields, nav and tabs; `heading` 16/24 bold for cards; `heading-lg` 20/28 bold for dialogs and sections; `meta` 13/18 and `caption` 12/16 for secondary text; `eyebrow` 11/16 bold uppercase with 0.06em tracking.
- Figures use Satoshi with `tabular-nums` (`kpi` 32px bold, `kpi-sm` 22px bold) so columns line up.
- Tracking: display and heading styles run tight (the brand's -1%, up to -2% at display sizes) and so do labels on controls; body text and anything 13px or smaller run at 0 so small text stays open; `eyebrow` opens to +6%. Phone inputs are 16px so iOS never zooms.

### Spacing and layout

- A 4px scale: `space-1` (4) to `space-16` (64). Panes and cards sit 12px apart; card padding is 16 by 20; pane padding is 24.
- The shell: rail `rail-width` 240px, workspace header `header-height` 64px with the Simula title, content to the right. Reading and settings pages cap at `content-max` (1200px); tables and boards go full width.
- Prose runs at most `measure` (30em, about 70 characters at any size): page descriptions, assistant answers, notes and help. Never cap prose in `ch`. A ch is the width of a zero, and Satoshi's zero is so wide that 65ch runs past 100 characters.
- Breakpoints: under `bp-desktop` (1280) the rail collapses to icons; under `bp-tablet` (1024) the rail becomes a drawer behind a top bar and detail panes become sheets; under `bp-phone` (640) everything is one column and tables become lists. The shell measures its own width (container queries), so an artboard behaves like a browser window of the same size.
- Control heights: `control-sm` 32, `control-md` 36 (default), `control-lg` 44 (sign-in, the Ask bar). On phones and touch screens they grow to 40, 44 and 48, and nothing you press there is under 40px: chips, tabs and segmented options are 40, checkboxes, switches and toast buttons get 40 to 44px hit areas. Links inside a sentence or a breadcrumb trail keep a 24px target (the WCAG minimum everywhere). Keep 8px between neighbouring targets. Table rows: `row` 48, `row-compact` 40.

### Corners

Gentle corners, echoing the wordmark. **If it is a pill, you can press it**: buttons, filter chips, segmented controls and the switch are `radius-pill`, and nothing else is. Badges, tags and tooltips take `radius-sm`; inputs, selects and menu items `radius-control` (10); cards, menus and toasts `radius-md`; the rail, panes, dialogs and sheets `radius-lg`; sign-in and onboarding frames `radius-xl`. Avatars are circles. Nothing is square.

### Shadows and borders

Shadows are navy-tinted and quiet in light (`shadow-xs` to `shadow-xl`), deeper and plain in dark, where hairlines do most of the separating. Cards on the canvas get `shadow-sm`; cards inside a pane get none. Never a hard or black drop shadow in light.

### States

- **Focus** is the `focus-ring`: a 2px gap in the ground colour, then 2px of `focus` (blue in light, brand yellow in dark), as box-shadow so it follows the radius. Inputs show focus as a 2px `focus` edge. On the rail the ring is yellow. Every focus style also keeps a transparent outline, so Windows High Contrast still draws one.
- **Hover** is the `hover` wash on rows, ghost buttons and menu items; filled buttons step to their `-hover` token. Buttons press down 1px.
- **Disabled** fades to `opacity-disabled` (0.5), loses its shadow and says why nearby.
- **Loading**: nothing under a second, Skeleton where content will appear, LoadingState with Clarity working when waiting on another system.
- **Partial outage**: the rest of the screen keeps working. Say which source is unavailable and when it was last checked.

### Motion

One curve, `ease-standard` (cubic-bezier(0.2, 0.8, 0.2, 1)), for 120 to 260ms (`duration-fast`, `duration-base`, `duration-slow`): menus rise 6px and fade in, the segmented selection slides, cards lift 1px on hover, sheets slide in from the right. Character scenes change over `duration-scene` (1.25s) and then stop. Under reduced motion things still fade, so state changes stay visible, but nothing slides, lifts or loops. The one exception is a loading indicator: spinners and the indeterminate bar slow right down instead of stopping, because one that stood still would look like a hang.

### Contrast

Checked for every pair a usage note names, in both themes (162 pairs, no failures), including translucent washes laid over the surface they sit on. `text` on `surface` is 18.9:1 light and 13.9:1 dark; `text-muted` 9.2:1 and 7.6:1; `text-subtle` at least 4.6:1 on `surface`, `surface-subtle` and `canvas`, and on selected rows secondary text switches to `text-muted`; status text at least 5.3:1 on its own surface; `rail-text` 14.9:1 and `rail-muted` 5.5:1 on the rail; `on-primary` 18.9:1 light and 6.9:1 dark; `line-control` at least 3:1 on every surface, the canvas, the sunken track and a hovered row (3.7:1 on `surface` light, 4.1:1 dark), and `focus` 4.4:1 on `surface`; `chart-compare` 3.7:1. Chart series pass 3:1 on `surface` and the colour-blind separation checks in both themes.

## Brand marks and imagery

- **Logo.** Use the Logo component or the files in Logos, never type or a redraw. Navy on light, white or light-blue on navy, navy on brand blue. Clear space equals the height of the i body; 28px preferred, 17px minimum. In product it lives in the rail lockup and on sign-in only.
- **Product lockup.** The wordmark, a hairline, then the product name in Satoshi Bold 11px uppercase, tracked 0.14em (ProductLockup). One per screen, top left of the rail.
- **Characters.** Chaos and Clarity mark states: welcome, working, done, all caught up, needs a person, nothing found. One per screen, never in dense working views, never recoloured, flipped or cropped. They are the brand's 2D drawings; 3D only on request, and never both on one screen. Chaos is the system's mess, never the person's mistake. The assistant's avatar is Clarity's face. Full guide: Chaos and Clarity in the product.
- **App icon.** Clarity's calm face on a navy rounded square (App icons). Favicon: the 64px calm face.
- **Photography.** None in product screens. Team headshots only as avatars. Editorial imagery from the brand library stays on the website.
- **Illustrations.** The flat scenes (Illustrations) are for emails, docs and printed material. Product screens use the 2D characters (Clarity and Chaos standing).

## Iconography

Icons are Lucide (lucide-react, the shadcn default): 24px grid, 2px stroke, round caps and joins, `currentColor`, no fill. Sizes: 18 in the rail, 16 in buttons, inputs, menus and tables, 14 in chips and meta lines, 12 in badges, 20 to 24 in empty states. The bundle carries 255 of them by name (`window.Jiffi.iconNames`); add others from Lucide at the same stroke. Never mix icon sets, never use emoji as icons, and give every icon-only button a label and tooltip.

## Components

`window.Jiffi` holds 74 React components, grouped as foundations, brand, actions, inputs, forms, status, data, charts, feedback, overlays, navigation and the assistant, plus `formatNumber` (en-AU), `iconNames` and `characterPoses`. Every card below has its guidelines and a live preview in both themes. Tables, metric cards and charts take plain data (declarative column types, series lists), so a design on a canvas and the shipped product describe the same thing. They behave like the real thing too: keyboard patterns for every widget, focus that moves into overlays and back, Escape that closes only the top layer, menus and lists that open in a portal so nothing clips them, and loading, empty and error states on tables, metrics and charts.

Production code does not import this bundle. It uses shadcn/ui themed with these tokens, from the starter in `starter/` (see Building it): the bundle is the visual and behavioural contract that the shadcn components are dressed to match.

## Using this system

- **Namespace** `Jiffi`. React 18 on the page (`window.React`, `window.ReactDOM`).
- **Load, in order:** `tokens.css` (the variables and the three `@font-face` rules, which point at `fonts/`), `components/bundle.css`, then `components/bundle.js`.
- **Fonts** ship as files: `fonts/Satoshi-Variable.woff2`, `fonts/Satoshi-VariableItalic.woff2` (weights 300 to 900) and `fonts/Simula-Book.woff2` (licensed to Jiffi for Jiffi work only).
- **Provider:** wrap each screen in `Jiffi.Root` (`theme="light"` or `"dark"`). Plain markup between components uses the CSS variables (`var(--surface)`, `var(--text-muted)`, `var(--space-4)`). Menus, selects, dialogs and sheets render into a portal on `body` at `z-popover` and copy the theme of the place they opened from.
- **On a Design canvas:** copy `tokens.json`, `tokens.css`, `fonts/` (all three files), `components/bundle.css` and `components/bundle.js` into the canvas's `ds/jiffi/` folder, then load `ds/jiffi/tokens.css`, `ds/jiffi/components/bundle.css` and `ds/jiffi/components/bundle.js` after the support script. Mount components as `<x-import component-from-global-scope="Jiffi.Button" variant="primary">Approve</x-import>`; icons as `Jiffi.Icon` by name. The canvas wraps each mounted component in a plain div: Field and Tooltip find the control inside, List takes its rows as `items`, and props that take elements (AppShell's `sidebar`, PageHeader's `actions`, `primary` and `meta`) are built in the artboard's script with `React.createElement`, as the template screens on the Jiffi canvas do.
- **Sample data:** screens with it carry `Jiffi.SampleBadge` beside the title, and invented names (clients, people, places) go in square brackets ("[Harbour Foods]"), so nobody takes them for real ones. The badge covers every figure on the screen.
- **Types:** `components/index.d.ts` describes every prop (it compiles under TypeScript strict).
- **Product code:** `starter/` holds the Next.js 16, Tailwind CSS 4 and shadcn/ui starter generated from `tokens.json`: `app/globals.css`, fonts, the patched shadcn components, the Jiffi composites (AppShell, MetricCard, EmptyState, ErrorSummary and more) and `lib/format.ts`, which formats numbers exactly like `Jiffi.formatNumber`. `starter/examples/` is a small working product built with it (Wingmait): Home with figures and a chart, a timesheets list and record with approvals, Send back and Undo, an invoices page with its source down, settings, help, and a kit page.
