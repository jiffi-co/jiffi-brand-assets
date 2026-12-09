# Screen patterns

Every Jiffi product is built from the same dozen screens. Start from the closest pattern, keep its structure, and change the content. Each one is drawn with the real components on the Jiffi SaaS template canvas.

## The shell

- **AppShell**: a "Skip to content" link, the `canvas`, the inset rail (Sidebar) 12px from the edges, and the main column (`main`, the target of the skip link) 12px to its right. Under 1024px a top bar holds the menu button and the lockup.
- **The rail, top to bottom:** ProductLockup; the search or ask trigger (opens the CommandMenu, ⌘K); NavGroups under eyebrows, eight top-level destinations at most; a footer with Settings and Help; the signed-in person, which opens the account menu.
- **The main column:** PageHeader (breadcrumbs from two levels deep, the Simula title, a one-line description, meta badges, actions on the right, Tabs underneath), then the page's panes and cards.
- **Spacing:** page padding `space-6` (24px), `space-4` on phones; `space-6` between the header and content; `space-8` between page sections; `space-3` between cards and panes.
- **Widths:** reading, settings and forms cap at `content-max` (1200px), with form columns at 640px. Tables, boards and reports use the full width.
- **Scrolling:** the rail stays put; the main column scrolls. Toolbars and table heads stick.
- **One primary action per page**, in the header or at the end of the form. Everything else is secondary or ghost.

## Pages

### Home

What needs me, and how are we tracking. The only page with a greeting and the AskBar.

1. Greeting in `display` Simula ("Morning, Jake.") and one summary line in `body-lg` ("You have 3 things waiting and 2 invoices due this week.").
2. AskBar.
3. **Waiting on you:** a List of up to five ListRows, each with its badge and the next step in the meta line, then "See all".
4. **This month in figures:** two to four MetricCards in one row, at most one `hero`.
5. One chart at most, then recent activity (Timeline) if it helps.

Nothing on Home that is neither actionable nor a headline figure.

### Records

The index of one kind of thing: clients, timesheets, invoices.

1. PageHeader: the plural noun, a description with the total ("312 clients"), the primary action ("Add client").
2. Toolbar: SearchField, FilterChips, Spacer, then the view switcher and exports.
3. DataTable with Pagination in its footer. Selecting rows swaps the filters for bulk actions. The toolbar and table sit 12px apart, as one block.

The first column names the record; seven columns at most. The naming cell is the row's link, so rows open from the keyboard as well as by click. A row opens the record: beside the list on wide screens, as a Sheet under 1280px, or as its own page when it is complex. Give long tables a `maxHeight` so the head stays in view while the rows scroll.

### List and detail

For queues and inboxes people work through one item at a time.

- List on the left (360 to 400px, its own scroll), the record on the right.
- The open row takes `selected-strong` with a `selected-line` edge; the detail has its own header with the status badge and the actions.
- Up and Down move between rows; the detail follows. After an action, move to the next item that needs the person, and say so in a toast.

### Record

One thing in full: a client, an employee, a project.

- Breadcrumbs, the record's name as the title, its status badges as `meta`, one primary action plus an Ellipsis Menu for the rest.
- Tabs for its sections (Overview, Activity, Files), two to seven.
- Overview in two columns: the main column holds the details (DescriptionList) and related records; the side column holds the summary, the people, and the Timeline.

### Report

How something is tracking over a period. See Reporting and data for the charts.

- PageHeader with the period (SegmentedControl: Week, Month, Quarter, Year, or a date range) and the comparison ("vs last month").
- A row of MetricCards, then the one chart that answers the page's question, then the breakdown table.
- A footnote under the figures: the source, when it was updated, and what is left out.

### Settings

- A sticky SideNav beside one column of FormSections (split layout: title and description on the left, fields on the right).
- Each section saves on its own with its own FormActions. Switches apply immediately and need no save.
- A danger zone last: `danger` buttons, each opening a confirmation.

### Create and edit

| Size | Use |
| --- | --- |
| Up to five fields | Dialog (520px) |
| A longer edit where the list still matters | Sheet (440px) |
| Anything long or multi-part | Its own page with FormSections |

One column; FormRow only for fields that belong together; FormActions at the end with Cancel then the primary. Validate when a field is left and on save; keep everything typed when something fails. When a save fails on a long form, put an ErrorSummary at the top (it takes focus) and keep the Field errors inline. A dialog with a form stops closing on a scrim click once something is typed (`scrimClose={false}`).

### Setup

Connecting systems and first-run configuration.

- Stepper with five steps at most, each named by its outcome ("Connect Deputy").
- One decision per step, with one line on why it matters.
- When connecting a system, say what we will read and what we will change, before the person signs in to it.
- Clarity `building` on the first step, `success` at the end, then the first useful thing to do.
- Progress is saved; safe steps can be skipped and finished later.

### The assistant

- Ask from the AskBar on Home, or ⌘K and the rail search anywhere else. Once there are answers, the AskBar and the answers share one column, no wider than 880px, newest answer last.
- While it works, it says what it is doing: Thinking for one step, an AISteps log for more, open while it works and folded to one line ("Checked 5 timesheets") once it has answered. A Stop button sits where the status will go. Long jobs use LoadingState and can run in the background.
- Its answer is an AIAnswer: the question in full (the answer's heading), the answer, Source chips for every figure, its status and its actions. A draft is Drafted, with Use this, Edit and Discard; an answer is Answered, with the actions it leads to and up to three follow-up questions, which are quiet buttons so the actions stay the next move. Footer actions are default-size buttons, in an answer and in a proposal alike.
- The answer appears as it arrives (`streaming`), and its sources, suggestions and actions wait until it is complete. A screen reader hears one polite line when it starts and one when it ends, with the answer's first sentence; never every word, and never a finished answer that loads in.
- When it can't finish, the answer is Failed, says which step and which system, keeps what it found, and offers one Try again in its footer. Stop keeps what it found too, and the answer is Stopped. After Try again or Stop, focus moves to the steps' line or the question.
- It never sends, approves, pays, changes another system or deletes by itself. It prepares, then asks in an AIProposal, with the person's request under its name when there was one; a person presses the button. One proposal waits at a time, and its action is the only primary on the screen. A failed proposal keeps Try again; Not now can be undone.

### Sign in

- The `canvas` ground, one panel at `radius-xl` and 440px wide, ProductLockup at the top, a `hero` Simula line ("Welcome back").
- Single sign-on first (Microsoft, Google) as `lg` secondary buttons, then email.
- Character `welcome` beside the panel on wide screens; nothing on phones.
- Footnote: "Trouble signing in? Ask your Jiffi admin."

## States

### Empty

| Kind | Character | Example |
| --- | --- | --- |
| Nothing yet (first use) | `building` or `reading` | "No clients yet." **Add client** **Import from Xero** |
| No results | `inspecting` | "No invoices match these filters." **Clear filters** |
| All done | `calm` | "All caught up. Nothing is waiting on you." |
| Could not load | `chaos` | "We couldn't load timesheets. Deputy is not responding." **Try again** |

Use `page` size when the empty thing is the whole page, `section` inside a card or pane, `compact` in narrow places. Inside a table, the empty state replaces the rows and keeps the header and toolbar.

### Loading

- Under a second: nothing.
- Content arriving in place: Skeleton in the shape of what is coming.
- Waiting on another system: LoadingState, naming the system and the work.
- Over ten seconds: say how long it usually takes and let people leave.
- A button that is working keeps its width, shows a Spinner and cannot be pressed twice.

### Problems

| Scope | Pattern |
| --- | --- |
| One field | The Field error, replacing its hint |
| A failed save on a long form | ErrorSummary at the top, linking to each Field error |
| One card or section | Alert (`danger`) with Try again, the rest of the page working |
| A source behind the page | Banner (`warning`) under the header, and the last good data stays, marked with its time |
| The whole page | EmptyState `page` with `chaos` and a way out |
| No access | EmptyState with `clarity`, who can grant access, and a link back |
| Not found | EmptyState with `inspecting` and a link to the list it belonged to |
| Offline | Banner (`neutral`): changes will save when the connection is back |

## Feedback, from lightest to heaviest

Use the lightest one that works.

1. **Inline** (a Field hint or error): about one control.
2. **Alert**: about one area, stays until resolved. Danger and warning interrupt a screen reader only when they are news; one already there when the page loads is a polite status.
3. **Banner**: about the whole page, under the header, one at a time, and a polite status unless it just appeared because something broke.
4. **Toast**: confirms something just happened, bottom centre, gone after 5 seconds (8 with Undo). Never for errors that need action.
5. **Dialog**: a decision that must happen before anything else and can't be undone. If it can be undone, do it and offer Undo instead.

## Overlays

- **Dialog** for confirmations of things that can't be undone, and short forms. One at a time, never a dialog on a dialog.
- **Sheet** for a record or an edit beside the list. A sheet may open a confirmation dialog.
- **Menu** for actions on one thing; destructive items last.
- **CommandMenu** to jump, act or ask from anywhere.
- **Tooltip** for labels and definitions only, never for anything people need to act.
- Menus, selects and tooltips open in a portal above everything (`z-popover`), so a card, table, sheet or dialog never clips them, and they flip to stay on screen.

## Table, list or cards

| The job | Use |
| --- | --- |
| Compare values across many records | DataTable |
| Work through items one at a time | List, with detail beside it |
| A few different things, each with its own shape | Cards |
| Anything on a phone | List |

## Finding your way

- **Rail:** the places in a product. **Tabs:** sections of one place. **SegmentedControl:** views of the same content. **SideNav:** sections of a long settings page. **Breadcrumbs:** two levels deep or more.
- The URL holds the state people would share: the tab, filters, sort, page and open record.
- Rail counts mean work: a yellow count is waiting on you, a grey count is waiting on someone else, and zero shows nothing.

## Screen sizes

| Width | What changes |
| --- | --- |
| 1280px and up | Full rail; list and detail side by side |
| 1024 to 1279px | Rail collapses to icons (`rail-collapsed`, 72px); detail panes become Sheets |
| 640 to 1023px | Rail becomes a drawer behind a top bar with the ProductLockup; list and detail become two screens with a back button |
| Under 640px | One column; tables become Lists; the primary action sits in a sticky bottom bar; dialogs rise from the bottom with full-width buttons; controls grow to 44px (40px small, 48px large) and inputs to 16px. Touch screens of any width get the same control sizes, and nothing you press there is under 40px; links in a sentence or a breadcrumb trail keep a 24px target. |

AppShell measures its own width (container queries), not the window, so a canvas artboard, a split view and a browser tab of the same width look the same. Forms and description lists are intrinsic too: they stack when their own space runs out.

## Keyboard

- ⌘K (Ctrl K on Windows and Linux; Kbd shows the right one) opens the CommandMenu everywhere; / focuses the search on list pages, unless the person has turned single-key shortcuts off in Settings (speech input and switch users need that); Enter opens the active item.
- Escape closes only the top layer: a menu inside a dialog first, then the dialog. Focus goes back to whatever opened it.
- Arrow keys move within lists, tabs, segmented controls and menus. Tab order follows reading order.
- A "Skip to content" link comes first on every page, and after a route change focus moves to `main` so people start at the top of the new page.
- After an action removes what had focus (approving the last row, Undo, closing a dialog that had no trigger), focus goes somewhere that makes sense, never to the page body: the next item, the page title, or the control that started it.

## Density

Comfortable is the default: 48px rows (`row`), 36px controls (`control-md`). Compact (40px rows, 32px controls) is for operations tables people scan all day. One density per table, never mixed, and never tighter than compact.
