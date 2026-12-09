# Brief for build agents

Paste this at the top of any task that asks an AI agent to design or build a Jiffi product, and fill the brackets. It is short on purpose. The system carries the detail; the brief sets the bar and leaves the agent room to think. Long, step-by-step briefs get literal, generic screens.

```
You're building [product]: an internal Jiffi tool that helps [who] [do what], so that [outcome]. It replaces [what they use today].

The source of truth is the Jiffi SaaS template design system ([link]). Before you design anything, read its README, Writing for the product, Screen patterns, Reporting and data, and Building it. Build the code from its starter. If the system already has a way to say something, use it.

Hold these lines:
- Tokens only. No raw colours, radii, shadows or fonts. Light by default; dark must work too.
- One primary action per view. Yellow is never text, Jiffi blue is never text on light, one Simula moment per screen.
- Real or labelled: live data, or sample data with the Sample data badge and invented names in [brackets].
- The assistant drafts and a person sends. Nothing is sent, paid, approved or deleted without a person pressing the button.
- Copy follows Writing for the product: sentence case, digits, Australian English, no em dashes, no exclamation marks, none of the banned words.
- Every screen has its loading, empty, error and partial-outage states, works at 390px wide, and works by keyboard alone.

Pass the gates before you call it done:
- impeccable: critique each screen; run detect at 1440 and 390 in light and dark until it is clean; no P0 or P1 left open.
- ui-ux-pro-max: check accessibility, touch, forms, navigation and charts against its rules for the shadcn and Next.js stacks; fix every Critical and High.
- Work through the Definition of done and include the review record in your hand-over.

You decide the composition: what each screen leads with, what can go, how the workflow feels. If the system can't express something the product needs, propose a component: show it, say why, and keep it in the system's language. Ask before you leave a gate failing.
```

## Filling it in

- **Who and what** in the people's own words ("payroll officers approving a week of timesheets"), not features. The agent designs better from the job than from a feature list.
- **What it replaces** (a spreadsheet, three Deputy tabs, an email chain) tells the agent what "faster" means.
- **Attach the data** it will show: the systems (Deputy, Xero), a sample export, the fields that matter, and who must never see what.
- **Name the first screen** if one matters most. Otherwise let the agent propose the flow and review that first.

## Reviewing what comes back

- Read the review record before the screens. No record, or a gate marked as skipped, means it isn't done.
- Check three moments by hand: the first screen with no data, the error when a source is down, and the main task on a phone.
- If it looks like any SaaS product with a navy sidebar, send it back with the Screen patterns and the Writing guide open, and ask for what this product should lead with.
