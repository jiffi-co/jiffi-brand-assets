# Round 2: Jiffi SaaS template 0.1.0

Run 2026-12-09T10:51:37.802Z. The bar is not met yet.

| Gate | Result | Detail |
| --- | --- | --- |
| Tokens | pass | colour tokens 82 \| pairs checked 228 \| fails 0 |
| Drift | pass | canvas, system and code agree; the screens are compared by eye, in by-eye.md beside the record |
| Detector | pass | 0 findings across 385 renders at 1440, 820, 390, light and dark; 108 accepted as recorded deviations |
| Accessibility | fail | axe 0 violations on 385 pages; 1096 scripted checks passed, 2 failed; at 320px 0 of 16 pages scroll sideways or cut content off |
| Canvas runtime | fail | not run: no canvas runtime at product/.cache/dc-runtime.js: read artifact-type/dc-runtime.js from any Design canvas and save it there (06-canvas.md) |
| Board sizes | pass | every frame fits its content on 61 boards, nothing on a board hides its own content, and every hole is filled |
| Coverage | pass | 1 of 1 surfaces covered |
| Craft | pass | 36/40 on 10 heuristics |
| Rules | pass | no Critical, High or Medium open (4 findings in all) |
| Record | pass | every tool version pinned and written down |

axe ran every rule on the routes. On component pages and board pages, which show a page frame more than once, it skipped landmark-no-duplicate-main, landmark-main-is-top-level, landmark-unique.

## Tool versions

- impeccable skill: not found
- ui-ux-pro-max: 2.15.0
- brandi: 1.23.0
- node: v22.23.4
- chrome: Google Chrome 158.0.8127.108
- detector: 0.1.36+engine (/Users/joseph/.impeccable/bin/0.1.36/impeccable)
- playwright: 1.64.1
- axe-core: 4.14.0
- next: 16.4.6
- react: 19.3.1
- react on the canvas: 18.3.1
- tailwindcss: 4.3.3
- radix-ui: 1.8.1
- shadcn: 4.23.1
- esbuild: 0.28.2
- typescript: 5.9.3

The detector scanned Page not found through a local proxy that answers 200, since it skips a page that answers 404.

## Canvas runtime

Not run: no canvas runtime at product/.cache/dc-runtime.js: read artifact-type/dc-runtime.js from any Design canvas and save it there (06-canvas.md)

## Coverage

- onetime (Onetime*, 6 boards): covered at 1440, 820, 390, with its states on OnetimeStates1440, OnetimeStates390, OnetimeStates820

## Shape the kit chose

- radius-xs, 3px: from the brand's scale, its xs step (3px)
- radius-sm, 5px: from the brand's scale, its sm step (5px)
- radius-list, 12px: the control radius plus the list's 4px padding, held to the card radius
- radius-xl, 20px: from the brand's scale, its 2xl step (21px), held to the pane radius (20px)

Not checked automatically: Screens on the canvas against the pattern definitions, and against the brand's own product once one is built from the starter (its example routes are the kit's worked example): compare them by eye, page by page, and record the result.

## Screens checked by eye

# Round 2: screens compared by eye

Compared on 9 December 2026: the Onetime boards in `product/canvas/` (rendered with `scripts/preview.mjs`) against the shipped onetime build on branch `feat/jiffi-look` (screenshots of the self-hosted build at 390, 768 and 1440, 29 states), and against the written patterns in `product/docs/2-screen-patterns.md` and `4-characters.md`.

## What agrees

- One card per screen on the off-white canvas, one navy pill per view, one Simula title per screen.
- The request flow's copy (title, the three steps, the server-held keys note) matches word for word.
- Characters only on outcome screens: success for link ready and sent, inspecting for gone, chaos only for the interrupted download, calm for an empty My secrets, Clarity on the sign-in panel.
- Status words with icons, never colour alone: "Waiting for an answer", "Not opened yet", "Opened".
- The client's answer screen at 390: quoted request, one field, the attach option, "Encrypt and send", the check-another-way note.

## Where they differ, and which leads

The product shipped first, so the product leads (product-system rule). Each difference is either a kit limitation recorded here or a change the system should take from the product.

| Where | Board (system) | Shipped product | Decision |
| --- | --- | --- | --- |
| Product lockup | ProductLockup sets "Secure share" in bold sentence case | "SECURE SHARE", Satoshi Bold 11px, tracked 0.14em, as the template README specifies | Kit finding: the kit's ProductLockup does not follow the Jiffi template's lockup rule. Open, owner Joseph Pons, class kit. |
| Expiry control | The system's boxed Select | A quiet dotted-underline option beside the clock icon (upstream 1time.io control, restyled) | Keep both: the board shows the system's control; onetime keeps its upstream control. Recorded, brand only. |
| Empty-state titles | Satoshi bold (the kit's EmptyState heading) | Simula title on outcome cards | Product leads: an outcome card is the screen's one Simula moment (template README: one Simula moment per screen). Open: EmptyState `page` variant could take the `title` style. Class kit. |
| Header links at 390 | TextLinks (ghost buttons truncated the lockup) | Plain links | Agree in effect. |
| Link ready | The request version | Both versions exist | Board shows the request version to match the Create board. |

Not compared here: dark theme (onetime is light only, decision pd6).

## Round 2

Boards regenerated after the round 1 fixes; the onetime build (PR #26, c914557) took the matching copy fixes. Re-compared: the request flow, the client answer states, gone states, My secrets (first use, entries, delete confirmation). The create label is "Send a secret" on both. The differences table above still stands (lockup case and EmptyState title face are kit findings).

## Failed checks

- Dialog: Escape closes a menu inside the dialog first, then the dialog: nothing swallows the second Escape: locator.evaluate: Timeout 30000ms exceeded.
- Menu: An action that opens a confirmation hands focus back to the trigger when the confirmation closes: focus moved into the confirmation

## Craft critique

How it ran: single-context (reviewer ran as a subagent and could not start its own)

| Heuristic | Score | What cost the point |
| --- | --- | --- |
| Visibility of system status | 4 |  |
| Match between system and the real world | 4 |  |
| User control and freedom | 3 | The kit's two open behaviour checks (Dialog: Escape with a menu inside; Menu: focus into a confirmation) still fail; the Onetime boards themselves now confirm deletes and let people remove rows |
| Consistency and standards | 3 | Kit specimens still break the kit's own writing rules (C9); My secrets with entries shows two navy primaries, 'Send a secret' and the row's 'Open' (C22) |
| Error prevention | 4 |  |
| Recognition rather than recall | 4 |  |
| Flexibility and efficiency of use | 4 |  |
| Aesthetic and minimalist design | 3 | My secrets first use says where things are stored twice, in the page description and again in the empty state (C24); the two primaries on My secrets with entries (C22) |
| Help users recognise, diagnose and recover from errors | 3 | 'Could not send. Try again.' names neither the cause nor that the typed secret is kept, and points to a Try again button that is not there (C21); the passphrase board draws no wrong-passphrase state (C20) |
| Help and documentation | 4 |  |
- P2: Designer annotation shipped as product copy under the My secrets list (fixed). Where: canvas/OnetimeStates*.dc.html, 'My secrets, with entries'. Evidence: The line now reads only 'Checked 29 seconds ago.' (shots/OnetimeStates1440.png, bottom left). The rule sentence stays only in the board caption above the frame. Owner: Joseph Pons. Class: brand only.
- P2: 'Saved in this browser' is not true of the Requests list (fixed). Where: canvas/OnetimeStates*.dc.html, My secrets first use and with entries; shipped mysecrets-entries-1440.png. Evidence: Page description: 'Secrets you send are listed in this browser only. Requests you make while signed in are also kept with your Jiffi sign-in, so they show up in any browser you sign in on. Status checks send only IDs, never contents or keys.' Empty state: 'Secrets you send from this browser, and requests you make while signed in, show up here...'. Matches onetime my-secrets.md:9-10. Owner: Joseph Pons. Class: brand only.
- P2: Client told to verify who asked, with no way to (fixed). Where: canvas/OnetimeStates*.dc.html, all /r/ answer states; shipped r-answer-1440.png. Evidence: Caution now: 'Only send it if you were expecting this from someone at Jiffi. Not sure? Call them before you send it.' The client can act on that from the page. A requester name would still help (a product decision, not required here). Owner: Joseph Pons. Class: reference.
- P2: 'Secret gone' gave no route for a recipient who never opened it (fixed). Where: canvas/OnetimeStates*.dc.html, 'Secret gone' and 'Request used up'; shipped v-gone-1440.png, r-gone-1440.png. Evidence: 'If you didn't open it, tell the person who sent it: someone else may have.' Used up: 'If you didn't answer it, tell the person at Jiffi who asked: someone else may have.'. Owner: Joseph Pons. Class: reference.
- P2: States boards omitted the high-stakes and in-progress moments (fixed). Where: canvas/OnetimeStates1440/820/390.dc.html (18 states). Evidence: The boards now draw: Your secret has arrived (Open the answer, 'It opens once, then it is deleted'); Ready to reveal and Passphrase needed; the Answer received (Open) and Expired request rows; Request used up; Encrypting and uploading ('3.6 of 9 MB', 'Uploading 40%'); Nothing to send; A file over 250 MB; Could not send; Incomplete link; and the delete confirmation. Shots: shots/OnetimeStates1440.png and shots/OnetimeStates390.png. Owner: Joseph Pons. Class: brand only.
- P3: Character beside the Link ready title (accepted). Where: canvas/OnetimeStates*.dc.html, Link ready and Your secret has arrived. Evidence: Recorded as product.json decision pd8. 4-characters.md:44 now names the result-card case: 88px, the only character on the screen, above the title on a phone (confirmed in OnetimeStates390.png). Owner: Joseph Pons. Class: brand only.
- P3: Client-facing pages showed the staff-only 'My secrets' link (fixed). Where: canvas/OnetimeStates*.dc.html, every /r/, /v/ and /f/ state. Evidence: Keyboard walk: each client section reaches only the lockup and then the card's controls (for example Tab 17 to 20 in 'A client answering a request', and 37 to 46 for the client states). No My secrets link remains. Owner: Joseph Pons. Class: brand only.
- P3: Answer textarea placeholder was an instruction (fixed). Where: canvas/OnetimeStates*.dc.html, /r/ states. Evidence: The TextArea has no placeholder (an empty box in shots/OnetimeStates1440.png). The kit's TextArea `secret` prop is used. Owner: Joseph Pons. Class: brand only.
- P3: Kit specimens break the kit's own writing rules (open). Where: rounds/round-2/pages: ComponentsForms1440 and FormActionsPreview; ComboboxPreview, MultiSelectPreview and ComponentsInputs1440; ComponentsFeedback1440 and EmptyStatePreview. Evidence: Still present in round 2: the 'Continue' button (grep in FormActionsPreview.preview.html and ComponentsForms1440.preview.html); the placeholders 'Type a name', 'Type a [client] name', 'Type a [supplier] name' and 'Type a cost centre'; the EmptyState title 'No clients yet.' with a full stop, against 1-writing.md:35. Owner: Joseph Pons. Class: kit.
- P3: First-use My secrets used the 'all caught up' pattern (fixed). Where: canvas/OnetimeStates*.dc.html, 'My secrets, first use'. Evidence: Title 'Nothing here yet', with the reading pose (holding a page) instead of calm. Matches the 2-screen-patterns.md 'Nothing yet' row. Owner: Joseph Pons. Class: brand only.
- P3: Same action, two labels (fixed). Where: canvas/OnetimeStates*.dc.html, My secrets first use and with entries. Evidence: Both headers now show 'Send a secret' (primary) and 'Request a secret' (Tab 50/51 and 55/56). The shipped build uses the same label. Owner: Joseph Pons. Class: brand only.
- P3: Header navigation changed affordance by width (fixed). Where: canvas/OnetimeCreate1440/820/390, OnetimeStates*. Evidence: Underlined text links at every width (shots/OnetimeCreate1440.png and OnetimeCreate390.png). Owner: Joseph Pons. Class: brand only.
- P3: Link ready: 'Copy' unnamed; Undo icon (fixed). Where: canvas/OnetimeStates*.dc.html, Link ready. Evidence: The primary is now 'Copy link' (Tab 8), and 'Request another secret' carries a Plus icon. Owner: Joseph Pons. Class: brand only.
- P3: Two removal affordances on rows; 'Delete now' unconfirmed and unnamed (fixed). Where: canvas/OnetimeStates*.dc.html, My secrets with entries and 'Delete now, confirming'. Evidence: Accessible name is 'Delete now: [breezy-moose]' (Tab 60). The confirmation reads 'Delete [breezy-moose] now?' with 'Its link stops working for everyone, and the secret is deleted. This can't be undone.' and buttons 'Keep it' and 'Delete [breezy-moose]'. Remove (X) is used only on rows that are already finished (Opened, Expired) and is named for its row. Owner: Joseph Pons. Class: brand only.
- P3: Sharing-mode switch inside a navigation landmark (fixed). Where: canvas/OnetimeCreate*.dc.html. Evidence: <div class="ot-modes" role="group" aria-label="Sharing mode"> holding links, the current one with aria-current="page"; the keyboard walk reaches Text, File and Request as links (Tab 3 to 5). Owner: Joseph Pons. Class: brand only.
- P3: Menu specimen shows a disabled item with no reason (open). Where: rounds/round-2/pages/ComponentsOverlays1440, Menu. Evidence: 'Mark as sent' is still disabled with nothing nearby saying why. Source: {label: "Mark as sent", icon: "Send", disabled: true}. Shot: rounds/round-2/craft/shots/overlays-menu.png. Owner: Joseph Pons. Class: kit.
- P3: Dialog 'On a phone' specimen drawn as the desktop dialog (open). Where: rounds/round-2/pages/ComponentsOverlays1440, Dialog 'On a phone'. Evidence: Still a centred card with inline 'Keep editing' and 'Discard changes' (shots/overlays-phone-dialog.png). The Onetime phone board's delete confirmation does stack full-width buttons (OnetimeStates390.png), so the component can do it, but the kit's specimen does not show it. Owner: Joseph Pons. Class: kit.
- P3: Phone states board frame clipped Link ready (fixed). Where: canvas/OnetimeStates390.dc.html (now 3400x3659). Evidence: Every column renders through its footer, including Link ready's Reference and private-answer-link note (shots/OnetimeStates390.png). Owner: Joseph Pons. Class: generator.
- P3: Expiry select had no visible label (fixed). Where: canvas/OnetimeCreate*.dc.html. Evidence: A visible 'Expires in' label sits before the '5 days' select at 1440, 820 and 390. The rendered combobox carries aria-labelledby="ot-expiry-label", whose text is 'Expires in', so the visible label is also its accessible name. Owner: Joseph Pons. Class: brand only.
- P3: Passphrase field sits above and outside the card that explains it; no wrong-passphrase state (open). Where: canvas/OnetimeStates*.dc.html, 'Passphrase needed'; shipped v-passphrase-1440.png has the same order. Evidence: DOM order: Field 'Passphrase from the sender' (TextInput secret), then a separate EmptyState 'Someone sent you a secret' holding 'Reveal the secret'. The input comes before the heading that gives it context, and the button that uses it is in a different box. The shipped build has a 'Wrong passphrase. Check it with the person who sent the link, then try again.' state that the board does not draw. Fix: put the field inside the card under its heading, above Reveal, and add the wrong-passphrase state. Owner: Joseph Pons. Class: reference.
- P3: 'Could not send. Try again.' is the vague error the writing guide rules out (fixed). Where: canvas/OnetimeStates*.dc.html, 'Could not send'. Evidence: Alert title='Could not send. Try again.' with no body. It does not say what failed or that nothing was sent. 'Try again' names a button that does not exist; the action is 'Encrypt and send' below. 1-writing.md Errors: what happened (and which system), why if known, what to do. Suggested: 'Your secret wasn't sent. The connection to Jiffi dropped. What you typed is still here, so press Encrypt and send again.' | Fixed after the review: onetime b2d766d and the board now read 'Not sent. What you typed is still here, so press Encrypt and send again. If it keeps failing, tell the person at Jiffi who asked.' Verified by the run, not the reviewer. Owner: Joseph Pons. Class: brand only.
- P3: Two primary buttons on My secrets with entries (open). Where: canvas/OnetimeStates*.dc.html, 'My secrets, with entries'. Evidence: Header 'Send a secret' is primary (navy), and the Answer received row's 'Open' is also primary (navy). README principle 3 and 2-screen-patterns.md: one primary action per page. When an answer is waiting, 'Open' is the page's job: drop the header button to secondary in that state, or make the row button secondary. Owner: Joseph Pons. Class: brand only.
- P3: Reveal copy hides how many views are left at the moment of an irreversible open (open). Where: canvas/OnetimeStates*.dc.html, 'Ready to reveal' and 'Passphrase needed'; shipped v-passphrase-1440.png. Evidence: 'It is decrypted here, in your browser. The link opens a limited number of times, then the secret is deleted.' Before 'Reveal the secret' the person should know whether this is their only view, for example on someone else's screen or the wrong device. Say the count: 'This link opens once. After you reveal it, it is deleted.'. Owner: Joseph Pons. Class: reference.
- P3: Storage explanation said twice on first use (open). Where: canvas/OnetimeStates*.dc.html, 'My secrets, first use'. Evidence: The page description (4 lines at 1440: 'Secrets you send are listed in this browser only. Requests you make while signed in...') sits directly above an EmptyState whose body repeats it ('Secrets you send from this browser, and requests you make while signed in, show up here...'). Keep the storage facts in one place and let the empty state say what to do. Owner: Joseph Pons. Class: brand only.
- P3: Loading button fades its progress label to about 3.7:1 (open). Where: Kit Button `loading`; seen on canvas/OnetimeStates*.dc.html 'Encrypting and uploading'. Evidence: Computed on 'Uploading 40%': opacity 0.5, bg rgb(15,6,60), colour white, aria-disabled=true, aria-busy=true. On the white card the label reads as white on about #87839E, roughly 3.7:1. The label is the live status, not a dead control. README States says a working button 'keeps its width, shows a Spinner and cannot be pressed twice'; the 0.5 fade belongs to Disabled. Keep full opacity for loading. Owner: Joseph Pons. Class: kit.

## Rules review

How it ran: single-context (reviewer ran as a subagent)

- Medium: Shipped staff create page: the request message and the passphrase field are named only by aria-label, with the placeholder as the only visible label (fixed). Where: onetime c914557 frontend/src/components/ShareOptions.astro:30-43 (#request-label 'What do you need?', #secretKey passphrase); not drawn on the Onetime boards. Evidence: #request-label has aria-label='What do you need?' and placeholder='For example, the Xero admin password', with no <label> and no visible text. #secretKey has aria-label and placeholder={t.passphrasePlaceholder} and no visible label. Once someone types, nothing on screen says what the field is. The request message is the text a client later sees under 'They wrote:', so it matters. ui-ux-pro-max ux 'Form Labels' (High: no placeholder-only inputs); docs/1-writing.md:132 and Field README: labels above fields, placeholders only as examples. The round-1 fix (R6) removed instruction placeholders from the /r/ and /v/ fields but missed these two. The Create boards draw 'Add a message' only as a closed ghost button, so the system has no drawn answer to copy (see N2). #secretKey also lacks autocorrect=off (it has autocapitalize=none and spellcheck=false), unlike the kit's secret prop. | Fixed after the review in onetime b2d766d: visible <label for> on #secretKey ('Passphrase') and #request-label ('What do you need?') in the self-hosted build, autocorrect off on the passphrase; verified in the built HTML (build/index.html, build/request-password-securely/index.html). Verified by the run, not by the reviewer: re-check in round 3. Owner: Joseph Pons. Class: reference.
- Low: The staff's own secret-entry screens are not drawn: Text and File create modes, and the opened 'Add a message' and passphrase options (open). Where: canvas/OnetimeCreate390, 820, 1440 (Request mode only). Evidence: Each Create board is one artboard in Request mode. Text mode is where staff paste a secret themselves (shipped NewMessageForm). File mode and the opened message and passphrase fields appear only in the reference shots (onetime-shots/create-signedin-*.png, file-form-*.png). Lower risk now that the kit has secret and maxSize, but these are the screens where N1's labels would have been caught. Owner: Joseph Pons. Class: brand only.
- Low: /v/ passphrase needed: the field comes before the heading that explains it, and no wrong-passphrase state is drawn (open). Where: canvas/OnetimeStates* 'Secret link (/v/), passphrase needed'. Evidence: shots/s390-secret-link-v-passphrase-needed.png: 'Passphrase from the sender' and its field sit above the card that holds 'Someone sent you a secret' and Reveal the secret, so reading and focus order give the field before its context and the field is far from its button (WCAG 1.3.2 meaningful sequence; ui-ux-pro-max Forms: group a field with its action). The board matches the shipped layout (v/index.astro). The shipped 'Wrong passphrase. Check it with the person who sent the link, then try again.' alert has no state on the boards. Owner: Joseph Pons. Class: reference.
- Low: FileDrop with multiple: when one drop has a wrong-type file and an oversize file, the oversize one is dropped without being named (open). Where: starter/components/system/file-drop.tsx take() (about lines 86-105). Evidence: Code read: big = files that pass accept and exceed maxSize; right excludes them; setTurnedAway names only `wrong` whenever wrong.length > 0. So 'a.exe and big.pdf' reports only that a.exe is the wrong type, and big.pdf disappears silently. This contradicts the README ('turned away with the reason and the fix, never silently'). Single-file mode, which onetime uses, is unaffected because two files are refused first. Fix: name both groups in one message. Owner: Joseph Pons. Class: kit.

## Accepted deviations

- Detector side-tab on * (selector nav-item), 93 findings: The 3px bar on the selected rail item is the state indicator WCAG 1.4.11 needs: the selected fill is about 1.3:1 against the rail, the bar is 3:1 or more. It is a navigation convention, not decoration on a card. Kit finding, reported back to Brandi.
- Detector nested-cards on OnetimeStates (selector container.rounded-md), 15 findings: The FileDrop drop zone inside the client's answer card is an input control inside a form, as the shipped onetime build draws it, not a card inside a card.
- Craft P3: Character beside the Link ready title. No reason recorded.

## Still open

- Craft P3: Kit specimens break the kit's own writing rules. Owner: Joseph Pons.
- Craft P3: Menu specimen shows a disabled item with no reason. Owner: Joseph Pons.
- Craft P3: Dialog 'On a phone' specimen drawn as the desktop dialog. Owner: Joseph Pons.
- Craft P3: Passphrase field sits above and outside the card that explains it; no wrong-passphrase state. Owner: Joseph Pons.
- Craft P3: Two primary buttons on My secrets with entries. Owner: Joseph Pons.
- Craft P3: Reveal copy hides how many views are left at the moment of an irreversible open. Owner: Joseph Pons.
- Craft P3: Storage explanation said twice on first use. Owner: Joseph Pons.
- Craft P3: Loading button fades its progress label to about 3.7:1. Owner: Joseph Pons.
- Rules Low: The staff's own secret-entry screens are not drawn: Text and File create modes, and the opened 'Add a message' and passphrase options. Owner: Joseph Pons.
- Rules Low: /v/ passphrase needed: the field comes before the heading that explains it, and no wrong-passphrase state is drawn. Owner: Joseph Pons.
- Rules Low: FileDrop with multiple: when one drop has a wrong-type file and an oversize file, the oversize one is dropped without being named. Owner: Joseph Pons.

## Sign-off

Signed off by Claude, run on Joseph Pons's behalf.
