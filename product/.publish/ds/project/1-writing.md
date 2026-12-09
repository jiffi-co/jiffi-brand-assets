# Writing for the product

The website sells clarity. The product has to deliver it, dozens of times a day, to people in the middle of a task. Same voice as the brand, at work: the sharp colleague who knows the system, says what is going on, and gets out of the way. Plain beats clever every time.

## The dial

Personality goes up where people have a moment, and down where they are working, worried or dealing with money.

| Moment | Dial | Sounds like |
| --- | --- | --- |
| Greeting, first run, setup finished, all caught up | Warm, a little dry | "Morning, Jake. You have 3 things waiting." "All caught up. Nothing is waiting on you." |
| Working screens: tables, forms, settings, reports | Plain | "Timesheets" "14 approved, 3 waiting on managers" |
| Errors, money, permissions, deleting | Straight and calm, no jokes | "Payment to [Harbour Foods] failed. The bank declined it. Check the BSB and try again." |
| The assistant | Plain, specific, sourced | "3 timesheets are over 38 h this week." with Deputy as the source |

## State, meaning, next step

The brand's copy formula (name the chaos, validate it, bring the fix, show how, invite action) compresses on screen to three beats: what is happening, what it means, what to do. Most status copy is two short sentences and a button.

- "Deputy is not responding. Hours below are from 9:42 am." **Try again**
- "2 shifts overlap on Tue 14 Oct. The roster can't publish until one moves." **Show shifts**
- "Your Xero connection expires in 3 days. Invoices will stop syncing." **Reconnect Xero**

## Voice

- **You and we.** "You" is the reader. "We" is Jiffi the company (support, billing, a change we made). The product itself never says "I"; only the assistant does, about its own work.
- **Contractions are natural** (can't, it's, you'll). Write "not" in full when the negative is the point: "Xero is not responding" reads faster and safer than "isn't".
- **Name the thing doing the work:** Deputy, Xero, the assistant, finance. Never "the system".
- **Never blame the person.** The form did not "receive invalid input"; it needs 11 digits.
- **Short.** One idea per sentence. If a sentence does not help someone act, cut it.

## Capitals and punctuation

- **Sentence case everywhere**, including buttons, tabs, titles, nav, badges and table heads. Proper nouns keep their own case: Xero, Deputy, Microsoft 365, ClickUp, BambooHR.
- **Full stops on sentences only:** body copy, alerts, toasts, hints, empty-state text. None on titles, labels, buttons, badges, menu items or table heads.
- **Uppercase is a style, not text.** Write eyebrows and table heads in sentence case; the `eyebrow` style uppercases them, so screen readers do not spell them out.
- **No em dashes, ever.** Commas, full stops or brackets. For ranges write "to": "9:00 am to 5:00 pm", "Mon to Fri", "1 to 25 of 312".
- No exclamation marks, no emoji, no "&" outside proper names ("Flo & Frankie").
- The ellipsis character (…) only for an action still running ("Saving…") and truncated text.

## Buttons and links

| Do | Don't |
| --- | --- |
| Approve | Submit |
| Save changes | OK |
| Reconnect Xero | Continue |
| Delete 3 invoices | Yes, delete |
| Invite someone | Add new user |
| See all timesheets | Click here, Learn more |

- **Verb first, one to three words.** The label is the outcome, so people know what happens before they press.
- **Destructive buttons say what goes and how many.** "Delete 3 invoices", never "Delete" on its own in a confirmation.
- **Cancel cancels.** Never Yes and No in a dialog.
- **Links say where they go**, and the words are unique on the page.
- **Same action, same word**, in every product (see Words we use).

## Titles and headings

- **Page titles are the nouns people use:** "Timesheets", "Clients", "[Harbour Foods]". Never "Dashboard", "Overview" or "Management".
- **Card titles say what the card shows:** "Waiting on you", "Hours this week", "Overdue invoices".
- **Plain over formal**, as in the brand's slide titles:

| Write | Not |
| --- | --- |
| Waiting on you | Pending approvals queue |
| Hours this week | Weekly utilisation metrics |
| Connections | Integration management |
| What changed | Change log entries |
| Who can see this | Visibility permissions |

## Status words

The same state gets the same word in every product, so people learn it once. Pair each with its Badge tone.

| State | Words | Badge tone |
| --- | --- | --- |
| Waiting on the reader | Needs you | `highlight` |
| Waiting on someone else | Waiting on [client], Waiting on finance | `neutral` |
| Happening now | In progress, Syncing, Scheduled | `info` |
| Going to plan | On track | `success` |
| Finished well | Approved, Paid, Sent, Live, Connected, Done | `success` |
| Heads up | Due soon, Stale, Near limit, Behind | `warning` |
| Something is wrong | Failed, Overdue, Blocked, Disconnected, Sync failed | `danger` |
| Made by the assistant | Drafted, Answered, Suggested | `ai` |
| Out of play | Archived, Paused, Snoozed, Inactive, Stopped, Not done | `neutral` |

A person's own unfinished work is "Draft" in `neutral`; an assistant draft is "Drafted" in `ai` with the Sparkles icon, so the two never blur. An answer to a question is "Answered".

## Errors

What happened (and which system), why if we know, and what to do. Keep everything the person typed.

| Where | Write |
| --- | --- |
| A field | "Enter an ABN with 11 digits" (not "Invalid ABN") |
| A section | "Xero didn't accept the invoice. The contact [Harbour Foods] is archived in Xero. Restore it in Xero, then send again." |
| A page | "We couldn't load timesheets. Deputy is not responding. Try again in a few minutes." with **Try again** |
| Part of a page | "Xero is not responding. Invoices below are from 9:42 am." The rest of the page keeps working. |
| No access | "Only finance can approve payments. Ask a finance admin to approve this one." |
| Not found | "We can't find that client. It may have been archived." with **Go to clients** |

Error codes go in a "Details for support" disclosure, never on their own.

## Confirmations

- **Title:** a question with the thing and the count. "Delete 3 draft invoices?"
- **Body:** the consequence, and what is safe. "They're removed for good. Sent invoices aren't affected."
- **Buttons:** Cancel, then the verb with the count in `danger-solid`: "Delete 3 invoices".
- Changes to a customer's account show the before and after and say what is recorded.
- If it can be undone, don't confirm. Do it and offer Undo.

## Success

Past tense, specific, and Undo when it can be reversed: "3 timesheets approved." **Undo**. Never "Success!", never "Done!".

## Empty, loading and waiting

| Situation | Title | Body and action |
| --- | --- | --- |
| Nothing yet | No clients yet | Add your first client, or bring them across from Xero. **Add client** **Import from Xero** |
| No results | No invoices match these filters | **Clear filters** |
| All done | All caught up | Nothing is waiting on you. |
| Waiting on a system | Pulling this week's hours from Deputy | This usually takes about a minute. You can leave this page; we'll keep going. |

Under a second, say nothing. Over ten seconds, say how long it usually takes and let people leave.

## Forms

- **Labels are nouns**, in sentence case, without colons: "Business name", "ABN", "Notes for finance".
- **Hints say the format or why it matters:** "11 digits" "Only finance can see this".
- **Placeholders show an example, never the label or an instruction:** `0412 345 678`.
- **Mark optional fields "(optional)".** Don't mark required ones.
- **Errors appear when the person leaves the field or presses save**, never while they type. Long forms also list the problems at the top, each linking to its field.

## The assistant

- In the interface it is "the assistant", or the product's own name for it.
- It may say "I" about its own work ("I found 3 timesheets over 38 h"). No feelings, no flattery, no "Great question", no apology theatre.
- **Every figure has a source**, shown as a Source chip, and it says what it could not check: "Friday's hours aren't in Deputy yet, so these figures stop at Thursday."
- **It drafts, people send.** Something a person will send is marked Drafted with the `ai` tone, and the actions are Use this, Edit and Discard. An answer to a question is marked Answered, and its actions are what the answer leads to: "Open the 2 timesheets".
- **It asks before it acts.** Before it sends, pays, approves, changes another system or deletes, it asks in an AIProposal: the title is a question with the thing and the count ("Send reminders for 2 invoices?"), the body says why ("Neither client has had a reminder yet."), the list shows every record it will touch, and the button repeats the verb and the count ("Send 2 reminders"). Under it: "Nothing happens until you press Send 2 reminders." While it works it names the work ("Sending 2 reminders"); afterwards it says what happened ("Sent 2 reminders at 9:45 am."). After Not now: "Nothing has changed."
- Its working line names the work: "Reading 12 timesheets", never "Thinking…" once it knows. Work of more than one step is an AISteps log: each step named by what it does ("Read 5 timesheets from Deputy", "Compared hours with the rosters"), the one in hand as it happens ("Comparing hours with the rosters"), with where each figure came from. Never model names, prompts or tool calls.
- Follow-up suggestions are what the person might ask next, in their words, and never ask what the answer already said: "And the week before?", "Who else is close to 38 h?". Three at most, each short; never "Tell me more".
- **When it can't finish, it says where it stopped and why, in the system's name:** "I read the 5 timesheets, but I couldn't get the rosters from Deputy, so I can't say which are over yet." The answer is marked Failed and offers Try again. When the person presses Stop, it keeps what it found and says so: "I read 2 of the 5 timesheets before you stopped me."
- The standing caveat sits under every answer: what to check first, then "The assistant can be wrong." By default, "Check figures before you send anything. The assistant can be wrong." AIAnswer adds the second sentence itself, so an answer can name its own check ("Check the shift notes in Deputy before you approve.") without losing it.

## Numbers, dates and units

Use `Jiffi.formatNumber` (or `Intl` with `en-AU`) rather than hand-formatting.

| Thing | Write | Not |
| --- | --- | --- |
| Counts in UI | 3 waiting | three waiting |
| Money in tables and detail | $36,120, or $36,120.50 when there are cents | $36120, $36,120.00, AUD 36,120 |
| Money on axes and cards | $36K, $1.2M | $36,120.00 |
| Negative money | -$1,200 | ($1,200) |
| Percentages | 12%, 12.5% | 12 %, 12.50% |
| A change in a rate | 3 pts (78% to 81%) | 3%, 3.8% |
| Hours | 37.75 h in tables, "37.75 hours" in sentences | 37.75hrs, 37:45 |
| Dates in sentences | 15 March 2026 | March 15, 15th March, 15/03/26 |
| Dates in tables | 15 Mar, Tue 14 Oct | 2026-03-15 |
| Times | 9:00 am, 5:30 pm | 9am, 09:00, 9:00AM |
| Relative time | 5 min ago, Yesterday, 3 days ago (exact time on hover) | a while ago |
| Phone numbers | 0412 345 678, (02) 9876 5432 | 0412345678 |
| ABN | 51 824 753 556 | 51824753556 |
| Financial year | FY26 (1 July 2025 to 30 June 2026) | 2025/26 |

Weeks start on Monday. Show the time zone when people work across states: "9:00 am AEST". In emails, docs and long help text the brand's prose rule applies (one to nine in words); in the interface, always digits, because people scan.

## Words we use

| Use | Not |
| --- | --- |
| Sign in, sign out | Log in, login (as a verb), log out |
| Set up (verb), setup (noun) | Set-up |
| Email | E-mail |
| People, team members | Users (outside admin settings), resources, headcount |
| Archive (reversible, the default) | Delete, when you mean archive |
| Delete (permanent, confirmed) | Remove, when it is gone for good |
| Approve, decline | Accept, deny, reject |
| Updated 9:42 am from Xero | Last refresh timestamp |

Use each business's own nouns (stores, venues, sites, shifts) once a product belongs to them.

**Never use** the brand's banned words (leverage, synergy, paradigm, holistic, ecosystem, utilise, facilitate, streamline as a verb, best-in-class, thought leadership, disrupt, innovative, scalable solution, deep dive, touch base, circle back, move the needle, low-hanging fruit) or these product ones: seamless, robust, powerful, intuitive, effortless, easy, simply, just ("just click"), oops, whoops, uh-oh, "Something went wrong", "Are you sure?", "Invalid", "Please wait", "Submit", "Click here", "Success!".

## Words for everyone

- Every icon-only button has a name that says what it acts on: "More actions for [Harbour Foods]".
- Never point by colour or position ("the red items", "the button on the right"). Name the thing.
- Characters are decorative (`alt=""`); the words beside them carry the meaning.
- Loading lines and toasts are announced (`role="status"`), so they must make sense read aloud on their own.
- Counts and changes carry their meaning in words for screen readers: "Approvals, 3 need you", "Up 6.2%, better vs last month". The components do this; hand-built ones must too.
- Errors are announced where they appear (the Field error region, the ErrorSummary), and the summary's links take people to the field.

## Ready to paste

| Situation | Copy |
| --- | --- |
| Save a form | Save changes |
| While saving | Saving… |
| Saved | Changes saved. |
| Leaving with unsaved changes | Leave without saving? Your changes to [this client] will be lost. **Keep editing** **Leave** |
| Retry | Try again |
| Freshness | Updated 9:42 am from Xero |
| Stale data | Xero last synced 3 hours ago. **Sync now** |
| Read only | You can view this. Only finance can change it. |
| Who will see it | Only you can see this. / The client is not emailed. |
| Sample data | These figures are examples. Connect Xero to see yours. |
| Signed out | You've been signed out. Sign in again to pick up where you left off. |
| Offline | You're offline. Changes will save when you reconnect. |
| Page not found | We can't find that page. It may have moved or been archived. **Go to Home** |
| Product email subject | 3 timesheets need you (not "Action required: pending approvals") |
