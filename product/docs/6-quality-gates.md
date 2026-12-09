# Quality gates

Nothing joins this system, and nothing ships in a Jiffi product, until it has passed two independent gates. They overlap on purpose but each owns different ground: **impeccable** judges craft (does it look and read like a considered product, and does it hold up at the edges), **ui-ux-pro-max** checks the rules (accessibility, interaction, forms, navigation, charts, the stack). Run both, record both.

## Who owns what

| Core area | impeccable | ui-ux-pro-max |
| --- | --- | --- |
| Overall design quality | `critique`: two isolated reviews, a design review scored on Nielsen's ten heuristics with cognitive load and persona checks, and the deterministic detector | Not its job here: its style generator is not used, because the brand is fixed |
| Visual craft | `craft-floor` and Operate mode (app UI): spacing rhythm, type, depth, states, browser surfaces; `polish`, `typeset`, `layout`, `colorize` within the brand | Typography and colour rules (contrast, line length, tabular figures) |
| Deterministic checks | `detect`: contrast, undersized text, nested cards, skipped headings, kickers above headings, side-border accents, text occlusion and more, on a page or a URL | |
| Accessibility | `audit` (one of five scored dimensions) | Priority 1: WCAG 2.2 AA contrast, focus appearance, target size, names, live regions, error summary, skip links |
| Touch and interaction | | Priority 2: touch sizes, cursor, loading and disabled states, feedback |
| Edge cases | `harden`: long and unbroken text, empty and error states, missing data, i18n and RTL, forced colours, reduced motion | Layout rules: no sideways scroll, wrapping, viewport units |
| Copy | `clarify`: one name for one thing, specific defaults, no stitched strings | |
| Motion | `animate` guidance on purpose and restraint | Priority 7: reduced motion, durations, no layout shift |
| Forms | | Priority 8: labels, hints, inline and summary errors, input types and autocomplete |
| Navigation | | Priority 9: landmarks, current page, deep links, focus on route change, mobile navigation |
| Charts | | Priority 10: chart type, colour-blind safety, legends, text alternatives, keyboard |
| Stack | | `--stack shadcn` and `--stack nextjs` rules |

## Running them

- **impeccable detect** on a running app, at desktop and phone widths: `impeccable detect --json --viewport 1440x900 <url>` and `--viewport 390x844`. On static pages: `impeccable detect --json file:///path/page.html`. In CI as root, point `PUPPETEER_EXECUTABLE_PATH` at a script that starts Chrome with `--no-sandbox`.
- **impeccable critique, audit, harden, clarify:** run them as the skill describes, each in its own context so one review doesn't colour the next. Give the reviewer the screens, the code and this system; ask for evidence (file and line, or a screenshot) for every finding.
- **ui-ux-pro-max:** search its rules for the area you are checking, one intent and two to five words at a time, then verify against the screen: `python3 <skill>/scripts/search.py "error summary focus" --domain ux`, `--domain chart`, `--stack shadcn`, `--stack nextjs`. Run it from a clean folder, not with `python -I`, which breaks its imports.
- **Behaviour checks** that neither tool automates: keyboard only, focus return, Escape order, focus after an action, the phone drawer and action bar, touch sizes, reduced motion, Windows High Contrast. This system keeps scripted versions of them (97 checks for the components, 126 for the starter and its examples).

## What passing means

| Gate | Pass |
| --- | --- |
| impeccable detect | No findings at 1440 and 390, light and dark (advisories may be listed) |
| impeccable critique | Nielsen total 32/40 or better, no heuristic under 3, no P0 or P1 open |
| ui-ux-pro-max | No Critical or High open; Mediums listed with an owner |
| Behaviour checks | All pass |
| Tokens | The token build reports no contrast failures |

## This system's record

Every component, the starter and its example screens went through both gates in October 2026 (impeccable 4.5.2 with detector engine 0.1.14; ui-ux-pro-max at its October 2026 rules), in five rounds. The assistant's step log, its check-before-acting card and its follow-up questions, adapted afterwards from the AI patterns at beautifului.dev, had a sixth round of their own, verified twice. Each round's reviewers worked in their own context, and every finding was fixed, or recorded below with a decision, before the next round started. A fresh install by the steps in Building it builds, lints and type-checks clean, and `next dev` shows no warnings.

| Round | impeccable critique | impeccable audit | impeccable issues | ui-ux-pro-max |
| --- | --- | --- | --- | --- |
| 1 | 27/40 | not scored | 1 P0, 6 P1, 11 P2 | 2 Critical, 15 High, 22 Medium |
| 2 | 29/40 | 16/20 | 3 P1, 4 P2 | 6 High, 10 Medium, 4 Low |
| 3 | 30/40 | 16/20 | 1 P1, 8 P2 | 5 High, 8 Medium, 14 Low |
| 4 | 30/40 | 15/20 | 3 P1, 8 P2 | 4 High, 4 Medium, 10 Low |
| 5 | 32/40, no heuristic under 3 | 16/20 | no P0 or P1 | no Critical or High, 2 Medium, 8 Low |
| 6, the assistant's new pieces | 30/40, then 34/40 on verification | 17/20, then 18/20 | 7 P2 and 10 P3, then 1 P2 and 4 P3, all fixed | 2 High, 4 Medium, 7 Low; then 1 High, 1 Medium, 4 Low; then 2 Low, both fixed |

The deterministic checks, on the final build:

| Check | Result |
| --- | --- |
| impeccable detect, every component preview | 0 findings in 225 scans (75 previews: light at 1440 and 390, dark at 1440), and 0 in the 21 scans of the assistant pieces after round 6. Round 1 found 103 |
| impeccable detect, canvas artboards | 0 findings in 27 scans (every artboard at 1440, every screen at 390, the assistant at 1024) |
| impeccable detect, starter screens | 0 findings in 48 scans (12 pages and states at 1440 and 390, light and dark; the detector skips a 404). Round 1 found 2 |
| axe-core, WCAG 2.2 AA and best practice | No violations on any canvas artboard, or on the assistant pieces in every state (thinking, streaming, stopped, failed; working, done, failed, not done), light and dark, 900 and 390 wide |
| Behaviour checks | 97 for the components and 126 for the starter and its examples, all passing |
| Token contrast | 162 pairs, 0 failures |
| Number formatting, design system against starter | Identical in 119 cases |

### What the gates changed

From impeccable:

- The work surface now carries Jiffi, not just the rail: yellow "needs you" counts on tabs and filter chips as well as the rail; Tags outlined with a category dot so they never pass for status Badges; warnings moved to amber so yellow only ever means "look here"; a distinct dark theme (hairlines that show, a rail edge, a brand button that no longer matches the primary).
- The eyebrow kicker above card titles is gone; uppercase is left to table heads and group labels.
- One focus style everywhere (plus the yellow rail ring and the inputs' 2px edge), each with a transparent outline for Windows High Contrast; selection, caret and scrollbar colours; `color-scheme` per theme.
- Harden: long and unbroken text wraps or truncates everywhere with the full text available; missing values say so instead of drawing zero; negative numbers chart correctly; tables, metrics and charts have loading, empty and error states; forced colours keep focus and selection visible; reduced motion keeps fades and drops movement and loops.
- Clarify: one word per state ("Drafted", "Snoozed", "On track"), one name for each problem ("Deputy is not responding", "Sync failed", "Not synced"), button labels of one to three words, specific defaults instead of "Working" or "Nothing to show yet", and sample copy that follows the writing rules.
- The examples became a working product: bulk approval acts only on the rows on screen, with a selection bar; a decision moves on to the next timesheet and says which; a record has its details and its history side by side; a record whose sync failed says so and offers the fix.

From impeccable, on the assistant (round 6):

- A failure is a state, not a dead end: an answer that can't finish is Failed, says which step and which system, keeps what it found and offers one Try again; a failed proposal keeps Not now, Edit and Try again; Not now can be undone; Stop keeps what it found.
- Follow-up questions became quiet buttons with the assistant's arrow, so the actions stay the next move; answer and proposal footers share one button size and stack the same way on a phone.
- A waiting proposal carries the assistant's line round it as well as Needs you, and says what was asked; the steps line folds to what was done and sits below the question in weight; one spinner at a time, and Thinking has the same shape as the steps line.
- The AskBar and the answers share one 880px column.

From ui-ux-pro-max:

- A responsive shell: the rail collapses to icons under 1280px and becomes a drawer behind a menu button under 1024px, sized by the shell itself, with a skip link first.
- Overlays that behave: focus moves in, stays in and comes back; Escape closes only the top layer; menus and lists open in a portal so nothing clips them.
- Focus never lost or hidden: after an action removes what had focus it goes to the next item, the page title or the control that started it; nothing focused sits under the phone action bar; toasts, menu items and charts show where focus is.
- Keyboard patterns for tabs, segmented controls, selects (with type-ahead), menus, the command menu, charts and table rows, and a setting that turns single-key shortcuts off.
- Touch sizes (nothing under 40px, 44px by default, 16px inputs) on phones and touch screens; 24px minimum targets everywhere.
- Forms: an ErrorSummary, announced field errors, required flags, prefixes and suffixes read with their field.
- Charts: a takeaway in the accessible name, a hidden data table, keyboard navigation (the bundle's charts also announce each point; the starter's Recharts charts show it in the tooltip and carry the same numbers in their hidden table), direct labels, and tooltips that stay inside the plot.
- Counts and changes read as words ("3 need you", "12 items", "Up 6.2%, better"), and only news interrupts: a warning already there when the page loads is a polite status.
- The assistant: one polite line per answer that says when the work starts and ends, with the answer's first sentence, never every word and never a finished answer loading in; the same failure twice is heard twice, and the line empties itself once spoken. The question is each answer's heading. After Try again, Stop, Not now or Undo, focus moves to the steps line, the outcome or the question, never to the page. The caret and the outcome stay visible in forced colours, and the steps line and source chips meet the touch sizes.

### Accepted deviations

Decided on purpose, with the reason. The owner for these and for everything still open is Jake Shelley until the system has a named maintainer.

| What | Decision | Why |
| --- | --- | --- |
| Body text is 14px on phones | UI text stays `body` 14/20 at every width; reading text is `body-lg` 16/24 everywhere; inputs are 16px on touch screens | Satoshi reads large for its size, and on a phone UI text is labels, rows and values. 16px everywhere would push a third of every list below the fold |
| Small controls are 40px on touch screens | Nothing you press on a touch screen is under 40px; default controls are 44px and large ones 48px; links in a sentence or a breadcrumb trail keep 24px | The web rule is 24px (WCAG 2.2 AA). 44px chips, tabs and segmented options would crowd a phone toolbar for no gain in accuracy |
| Radix keeps Tab inside an open menu or select | Left as Radix ships it | Escape and a choice both close it, so it is safe from the keyboard; overriding the library would break on its next release |
| A streamed record page returns 200 when the record is missing | Fine for internal tools; check before the page streams where the status matters | Next.js can't change the status once streaming has started; it adds `noindex` instead |
| The rail shows icons only between 1024 and 1279px | Labels show as tooltips on hover and keyboard focus and stay for screen readers; in the starter, Ctrl or Cmd B opens the rail in full | Full labels at that width would take a fifth of a laptop screen from the work |
| Spinners keep turning under reduced motion | They slow to 2.4s a turn; everything else stops or fades | A loading indicator that stood still would look like a hang, and the words beside it carry the state |

### Still open

- Interface strings are English only; there is no `strings` or locale override yet, and right-to-left layouts are not supported.
- The starter dresses 27 shadcn components. RadioGroup, SegmentedControl, Combobox and DatePicker still need adding and patching to match their cards.
- The starter has the AskBar but no assistant cards yet: compose AIAnswer, AISteps and AIProposal from shadcn pieces as Building it describes, keeping the bundle's semantics.
- DataTable has no shift-click range selection, and list-to-detail Up and Down movement is left to the product.
- Toast timing and pausing belong to Sonner in production; the bundle's Toast is static.
- In the bundle, text cut short on a wide screen (breadcrumbs, clipped table cells, chart end labels under 300px) shows in full only in a `title` tooltip, which needs a mouse. ListRow wraps instead under 480px of list, DataTable becomes a list under 640px, and the starter wraps everywhere.
- A component's `preview.html` renders inside the design system's card viewer, which loads `tokens.css` and the bundle around it. Opened on its own it is blank; add those three files to its head to view it elsewhere.
