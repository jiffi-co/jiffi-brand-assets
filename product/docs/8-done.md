# Definition of done

A screen or feature is done when every line below is true, and the review record is attached. "Mostly" is not done; write down what is left and who owns it.

## The job

- The screen answers its question first: what is happening, what it means, what to do next.
- One primary action, named for its result. Destructive actions confirm only when they can't be undone, and say what goes and how many.
- The assistant, if present, drafts and shows its sources and its steps, can be stopped, and says where it stopped when it can't finish, with Try again. Anything it would send, pay, approve, change elsewhere or delete goes through an AIProposal, and a person presses the button.

## Words

- Sentence case, Australian English, digits, the status words from Writing for the product.
- No em dashes, exclamation marks, emoji, "Submit", "Click here", "Something went wrong" or the banned words.
- Errors say which system, what happened and the fix, and keep what the person typed.
- Every figure says where it came from and when ("Updated 9:42 am from Xero"). Sample data carries the Sample data badge, with invented names in [brackets].

## Look

- Built from the tokens and components. No raw colours, radii, shadows or font sizes.
- Yellow is never text; Jiffi blue is never text on light grounds; one Simula moment on the screen.
- Pills only for things you press. Cards never inside cards. No small uppercase label above a heading.
- Light and dark both checked. Characters only in empty, loading, done, error, welcome and help moments, one per screen.

## States

- Loading (nothing under a second; skeletons in place; LoadingState naming the system when waiting on one).
- Empty: nothing yet, no results, all done.
- Errors: one field, one section, a source down with the last good data and its time, the whole page, no access, not found.
- Long names, big numbers and unbroken strings (emails, URLs) wrap or truncate with the full text available. Missing values say "Not set" or "No data", never a zero.

## Sizes

- Works at 1440, 1280, 1024, 768 and 390px wide with no sideways scrolling.
- Under 1024px the rail is a drawer behind a menu button; on phones tables become lists and controls are 44px (40px small).
- Text zooms to 200% without loss.

## Access

- Keyboard alone: everything reachable in reading order, a visible focus ring everywhere, Escape closes the top layer, focus returns to what opened it, the skip link works.
- Focus is never lost or hidden: after an action removes what had focus it goes to the next item, the page title or the control that started it, never the page body; nothing focused sits under a sticky bar. Single-key shortcuts can be turned off.
- Screen reader: one `h1` and a real heading outline; landmarks (`nav` named "Main", `main`); every control named, with the visible words in its name; counts and changes in words; errors and status announced, and only news interrupts (a warning already there when the page loads is a polite status).
- Contrast: text 4.5:1 (large text 3:1), controls and focus 3:1, in both themes. Never colour alone.
- Reduced motion: fades only; nothing slides, lifts or loops, and loading indicators slow down rather than stop. Windows High Contrast: focus, the current page and selected states still show, and the wordmark is still there.
- Targets at least 24px everywhere; on touch screens nothing you press is under 40px and default controls are 44px. Links in a sentence or a breadcrumb trail keep 24px.

## Data

- Numbers through `formatNumber`: exact in tables, compact on cards and axes, percent points as "pts".
- Charts follow Reporting and data: the right form, fixed series order, one axis, a legend for two or more series, a takeaway in the accessible name, a table view, and loading, empty and error states.

## Engineering

- `npm run build` passes with TypeScript strict, and `npx eslint .` reports nothing.
- Every page has a `metadata` title. Tabs, filters, sort, page and the open record are in the URL.
- Anything that reads the URL or the request (`params`, `searchParams`, `usePathname`, `connection()`) sits inside a Suspense boundary, so pages prerender and navigations stay instant with Cache Components on. No warnings in `next dev`.
- Server components unless a leaf needs the client. Images through `next/image` with sizes.
- No secrets or personal data in URLs or logs.

## Gates

- impeccable detect: clean at 1440 and 390, light and dark.
- impeccable critique: Nielsen total 32/40 or better, no heuristic under 3, no P0 or P1 open.
- ui-ux-pro-max: no Critical or High open; Mediums listed with an owner.
- Review record attached, using the template below.

## Review record template

```
Screen or feature:
Date, reviewer (person or agent):
impeccable detect: [findings at 1440 light / 1440 dark / 390 light / 390 dark]
impeccable critique: [Nielsen total, lowest heuristic, P0 to P3 counts]
ui-ux-pro-max: [Critical / High / Medium / Low counts; rules checked]
Behaviour checks: [keyboard, focus return, Escape, phone nav, reduced motion]
Fixed in this pass: [list]
Left open, with owner: [list]
```
