# Round 1: Jiffi SaaS template 0.1.0

Run 2026-12-09T09:45:38.829Z. The bar is not met yet.

| Gate | Result | Detail |
| --- | --- | --- |
| Tokens | pass | colour tokens 82 \| pairs checked 228 \| fails 0 |
| Drift | pass | canvas, system and code agree; the screens are compared by eye, in by-eye.md beside the record |
| Detector | pass | 0 findings across 4 renders at 1440, 820, 390, light and dark; 1 acceptance unused: side-tab on * matches no finding this round |
| Accessibility | fail | axe 0 violations on 4 pages; 33 scripted checks passed, 2 failed; at 320px 0 of 0 pages scroll sideways or cut content off |
| Canvas runtime | fail | not run: no canvas runtime at product/.cache/dc-runtime.js: read artifact-type/dc-runtime.js from any Design canvas and save it there (06-canvas.md) |
| Board sizes | pass | every frame fits its content on 0 boards, nothing on a board hides its own content, and every hole is filled |
| Coverage | pass | 1 of 1 surfaces covered |
| Craft | fail | 32/40 on 10 heuristics; open: P2 Designer annotation shipped as product copy under the My secrets list; P2 'Saved in this browser' is not true of the Requests list, and the empty state drops the qualifier; P2 Client is told to verify who at Jiffi asked, but the page never says who; P2 'This secret is gone' gives no route for a recipient who never opened it; P2 States boards omit the highest-stakes and in-progress moments |
| Rules | fail | open: High No secret-entry pattern: the client's password field on a phone has autocorrect, autocapitalise and spellcheck on; Medium The client's request flow is drawn in its happy state only: no empty-send error, sending progress, used-up or incomplete-link state; Medium A client with no account is shown a 'My secrets' link on the request and secret pages; Medium Text / File / Request switches pages but is drawn as a SegmentedControl (radio group) inside a nav; Medium FileDrop states a size limit it cannot enforce: no maxSize, so an oversize file fails late |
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

# Round 1: screens compared by eye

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

## Failed checks

- Dialog: Escape closes a menu inside the dialog first, then the dialog: nothing swallows the second Escape: locator.evaluate: Timeout 30000ms exceeded.
- Menu: An action that opens a confirmation hands focus back to the trigger when the confirmation closes: focus moved into the confirmation

## Craft critique

How it ran: single-context (reviewer ran as a subagent and could not start its own)

| Heuristic | Score | What cost the point |
| --- | --- | --- |
| Visibility of system status | 3 | OnetimeStates boards draw no in-progress state (encrypting, uploading) and no 'Your secret has arrived' state for staff; Link ready and My secrets status lines are otherwise good (C5) |
| Match between system and the real world | 3 | Client-facing request/secret pages show a 'My secrets' link the client can never use (C7); 'Saved in this browser' misdescribes the Requests list (C2) |
| User control and freedom | 3 | My secrets 'Delete now' has no confirmation or Undo drawn (C14); kit's open finding: Escape in a menu inside a dialog (already logged) |
| Consistency and standards | 3 | Same action named 'Create a one-time secret' and 'Create a new secret' (C11); header nav is ghost buttons at 1440/820 but underlined links at 390 (C12); kit specimens break the kit's own writing rules (C9) |
| Error prevention | 3 | Client is told to check who at Jiffi asked but the page never says who (C3); the open-once reveal confirmation is not drawn (C5); unconfirmed 'Delete now' (C14) |
| Recognition rather than recall | 3 | Create: expiry select shows only '5 days' beside a clock, no visible label (C19); Link ready: primary 'Copy' does not name which of two links it copies (C13) |
| Flexibility and efficiency of use | 4 |  |
| Aesthetic and minimalist design | 3 | Designer note leaks into product copy under My secrets (C1); character placed beside the Link ready title, outside the places 4-characters.md allows (C6) |
| Help users recognise, diagnose and recover from errors | 3 | Secret gone does not tell a recipient who never opened the link that someone else may have, the one interception signal the product has (C4) |
| Help and documentation | 4 |  |
- P2: Designer annotation shipped as product copy under the My secrets list (open). Where: canvas/OnetimeStates1440.dc.html (also 820, 390), section 'My secrets, with entries', footer line of the Secrets list. Evidence: Rendered text: 'Checked 29 seconds ago. Each status is a word and an icon, never colour alone.' DOM: <p class="type-meta" style="color: var(--text-subtle)">Checked 29 seconds ago. Each status is a word and an icon, never colour alone.</p> inside <section aria-label="Secrets">. The second sentence is the board's own caption rule ('Each status a word and an icon, never colour alone.') and would be built verbatim. Shot: rounds/round-1/craft/shots/OnetimeStates1440.png (bottom right), shots/OnetimeStates1440-forced.png. Owner: Joseph Pons. Class: brand only.
- P2: 'Saved in this browser' is not true of the Requests list, and the empty state drops the qualifier (open). Where: canvas/OnetimeStates*.dc.html, 'My secrets, empty' and 'My secrets, with entries'. Evidence: Page description on both: 'Saved in this browser. Status checks send only secret IDs, never secret contents or decryption keys.' Yet the Create board says Jiffi keeps request keys 'so you can open the answer on any device you sign in on', and the reference onetime/docs/design-system/pages/my-secrets.md:9-10 says requests show 'in any browser they sign in on' (islands/my-requests.ts, server-side o# owner records). Empty-state body on the board, 'Links and requests you make show up here', drops the reference's 'in this browser' (my-secrets.md:21), so it now over-promises for secrets. On a product whose trust rests on saying exactly where data lives, both lines should be scoped: secrets are kept in this browser, requests follow your Jiffi sign-in. Owner: Joseph Pons. Class: brand only.
- P2: Client is told to verify who at Jiffi asked, but the page never says who (open). Where: canvas/OnetimeStates*.dc.html, 'A client answering a request' (/r/); same in the shipped build (onetime-shots/r-answer-1440.png). Evidence: Intro: 'Someone at Jiffi asked you for this. They wrote:'. Caution: 'Only send it if you know who at Jiffi asked you for it. If you are not sure, check with them another way first.' No requester name or email anywhere on the card, so the client cannot act on the caution from the page, and 'them' has no referent. Reference request.md:21,65 names phishing fear as the client's blocker. Fix: show the requester ('[Name] at Jiffi asked you for this'; the server already holds the owner for signed-in requests), or rewrite the caution to something the client can check ('Only send it if you were expecting this request from Jiffi. If not, call your Jiffi contact first.'). Owner: Joseph Pons. Class: reference.
- P2: 'This secret is gone' gives no route for a recipient who never opened it (open). Where: canvas/OnetimeStates*.dc.html, 'Secret gone' (/v/); reference onetime/docs/design-system/pages/view.md:28 has the same copy. Evidence: Body: 'It was opened already, or it expired. Ask the person who sent it for a new link.' For a one-time link, 'opened already' when the recipient did not open it is the product's only sign of interception. The copy treats it as routine. Add one sentence: 'If you haven't opened it, tell the person who sent it. Someone else may have.' (straight and calm, per 1-writing.md errors row). Owner: Joseph Pons. Class: reference.
- P2: States boards omit the highest-stakes and in-progress moments (open). Where: canvas/OnetimeStates1440/820/390.dc.html (eight states drawn). Evidence: Not drawn: staff 'Your secret has arrived' with Open (request.md:47, the staff peak); the open-once confirmation before revealing (shipped v-reveal-*.png) and passphrase entry (v-passphrase-*.png); request rows 'Answer received' with Open and 'Expired' (my-secrets.md:19; the board shows only 'Waiting for an answer'); 'This request is used up' (request.md:96); and any loading state (encrypting/uploading; shipped file-uploading-*.png), which 2-screen-patterns.md Loading requires. Create's step 3 promises 'It appears here and in My secrets. You can open it once.' with no board showing either. Owner: Joseph Pons. Class: brand only.
- P3: Character placed beside the Link ready title (open). Where: canvas/OnetimeStates*.dc.html, 'Link ready' card header. Evidence: <x-import component-from-global-scope="Jiffi.Character" pose="done" size="{{s88}}"> sits left of the h3 title inside a Card. 4-characters.md Rules: 'Only in EmptyState, LoadingState, sign-in, setup and help. Never in ... page headers'. The reference (request.md:41) asks for success Clarity here, so either record an exception in product.json decisions or move it into an EmptyState-style success block. On 390 it adds 80px above the link and Copy (OnetimeStates390.png). Owner: Joseph Pons. Class: brand only.
- P3: Client-facing pages show the staff-only 'My secrets' link (open). Where: canvas/OnetimeStates*.dc.html: 'A client answering a request', 'Sent to Jiffi', 'Secret gone', 'Download interrupted'. Evidence: Each header renders <nav aria-label="Account"> with Button href="#my-secrets" 'My secrets'. Reference my-secrets.md:14: 'the header link (shown only to signed-in staff or the staff network)'. A client with no account lands on an empty list. Owner: Joseph Pons. Class: brand only.
- P3: Answer textarea placeholder is an instruction (open). Where: canvas/OnetimeStates*.dc.html, 'A client answering a request'. Evidence: TextArea placeholder='Type the password or secret here' under the label 'The password or secret'. 1-writing.md Forms: 'Placeholders show an example, never the label or an instruction.' For a secret, no example is right: leave it empty. Owner: Joseph Pons. Class: brand only.
- P3: Kit specimens break the kit's own writing rules (open). Where: pages/ComponentsForms1440 (FormActions 'Start, for a narrow form'), Combobox/MultiSelect previews, pages/ComponentsFeedback1440 (EmptyState). Evidence: FormActions specimen buttons 'Back' 'Continue' (1-writing.md Buttons table lists Continue under Don't). Placeholders 'Type a name', 'Type a [client] name', 'Type a [supplier] name', 'Type a cost centre' are instructions (Forms rule). EmptyState titles end in full stops ('No clients yet.', 'No invoices match these filters.', 'All caught up.', 'We couldn't load invoices.') while 1-writing.md says no full stops on titles; 2-screen-patterns.md quotes them with stops, so the docs disagree too, and the Onetime boards follow the no-stop rule. Shot: shots/full-ComponentsFeedback1440.png, full-ComponentsForms1440.png. Owner: Joseph Pons. Class: kit.
- P3: First-use My secrets uses the 'all caught up' pattern (open). Where: canvas/OnetimeStates*.dc.html, 'My secrets, empty'. Evidence: EmptyState picture caught-up (calm), title 'Nothing waiting'. 2-screen-patterns.md Empty: 'Nothing yet (first use)' takes building or reading and a 'No X yet' title; calm is 'All done'. The reference chose one state for both (my-secrets.md:21); record that as a decision or split the two. Owner: Joseph Pons. Class: brand only.
- P3: Same action, two labels, and the empty page drops it from the header (open). Where: canvas/OnetimeStates*.dc.html, My secrets empty vs with entries. Evidence: Empty: header has only 'Request a secret'; EmptyState action 'Create a one-time secret'. With entries: header 'Create a new secret' (primary) + 'Request a secret'. 1-writing.md: 'Same action, same word'. Owner: Joseph Pons. Class: brand only.
- P3: Header navigation changes affordance by width (open). Where: canvas/OnetimeCreate1440/820 vs OnetimeCreate390. Evidence: 1440: Jiffi.Button variant=ghost size=sm 'My secrets', 'Sign out' (no underline). 390: Jiffi.TextLink standalone, underlined (diff of the two .dc.html files). Shots OnetimeCreate1440.png vs OnetimeCreate390.png. Owner: Joseph Pons. Class: brand only.
- P3: Link ready: primary 'Copy' does not name its link; 'Request another secret' carries an Undo icon (open). Where: canvas/OnetimeStates*.dc.html, 'Link ready'. Evidence: Primary Button icon=Copy 'Copy' sits above Button 'Copy private answer link'; the two copy different credentials (one to send, one to keep like a password). Button icon=Undo2 'Request another secret' reads as undoing this request. Fix: 'Copy link'; Plus or KeyRound icon. Owner: Joseph Pons. Class: brand only.
- P3: Two removal affordances on My secrets rows; 'Delete now' unconfirmed and unnamed (open). Where: canvas/OnetimeStates*.dc.html, 'My secrets, with entries'. Evidence: Row [breezy-moose]: Button variant=danger 'Delete now' (accessible name has no object; keyboard path reaches it as 'Delete now' at Tab 36). Row [calm-otter]: IconButton X 'Remove [calm-otter] from this list'. No confirmation, Undo or result state is drawn for deleting an unopened secret, which cannot be undone. The shipped row shows both buttons (mysecrets-entries-1440.png); the board drops one per row with no visible reason. 1-writing.md: destructive buttons say what goes. Owner: Joseph Pons. Class: brand only.
- P3: Sharing-mode switch wrapped in a navigation landmark (open). Where: canvas/OnetimeCreate*.dc.html. Evidence: <nav aria-label="Choose sharing mode"><Jiffi.SegmentedControl label="Sharing mode"> exposes a radio group (Tab 3: BUTTON role=radio 'Request') as a navigation landmark, and Text/File/Request are different forms, which 2-screen-patterns.md 'Finding your way' assigns to Tabs, not SegmentedControl (views of the same content). Drop the nav wrapper, or use Tabs if each mode has its own URL. Owner: Joseph Pons. Class: brand only.
- P3: Menu specimen shows a disabled item with no reason (open). Where: pages/ComponentsOverlays1440 (Menu, 'Drawn in place' and 'Shown open at its trigger'). Evidence: 'Mark as sent' disabled, nothing nearby says why. README States: 'Disabled ... says why nearby'. Shot: shots/full-ComponentsOverlays1440.png. Owner: Joseph Pons. Class: kit.
- P3: Dialog 'On a phone' specimen is drawn as the desktop dialog (open). Where: pages/ComponentsOverlays1440, Dialog 'On a phone' ('Discard your changes?'). Evidence: Centred card with inline Keep editing / Discard changes buttons. 2-screen-patterns.md Screen sizes: under 640px 'dialogs rise from the bottom with full-width buttons'. Shot: shots/full-ComponentsOverlays1440.png. Owner: Joseph Pons. Class: kit.
- P3: Phone states board frame clips the Link ready column (open). Where: canvas/OnetimeStates390.dc.html (canvas.json frame 3400x1038). Evidence: Rendered at its canvas frame, the Link ready column is cut below the 'Anyone with this link can answer it once' alert: the Reference line and the private-answer-link guidance ('Treat it like a password: store it in Vaultwarden') never show. Shot: shots/OnetimeStates390.png. The frame height should come from the tallest column. Owner: Joseph Pons. Class: generator.
- P3: Expiry select has no visible label (open). Where: canvas/OnetimeCreate*.dc.html. Evidence: Clock icon + Jiffi.Select aria-label='How long the link lasts' showing '5 days'; sighted users must infer that 5 days is the link's life, not a delay. Add a visible 'Expires in' label (the Link ready state already says 'Expires in 5 days'). Owner: Joseph Pons. Class: brand only.

## Rules review

How it ran: single-context (reviewer ran as a subagent)

- High: No secret-entry pattern: the client's password field on a phone has autocorrect, autocapitalise and spellcheck on (open). Where: canvas/OnetimeStates390, 820 and 1440 (Request link /r/, a client answering a request): Jiffi.TextArea inside Field 'The password or secret'; components/TextArea/README.md, TextInput/README.md, docs (no guidance anywhere). Evidence: Playwright DOM probe of rounds/round-1/pages/OnetimeStates390.preview.html: textarea#:rb:-control has autocomplete=null, autocapitalize=null, spellcheck=null (all default on). grep of product/docs and components/*/README.md for secret|spellcheck|autocapitalize: no hits. The shipped reference sets all three on the same field (onetime frontend/src/pages/r/index.astro:40-42, also v/, f/, NewMessageForm, ShareOptions). Effect on a phone: the first letter of a typed password is capitalised and words are autocorrected, so the secret Jiffi receives is wrong; predictive keyboards learn it; browser enhanced spellcheck can send the text to a cloud service before it is encrypted in the browser. ui-ux-pro-max ux rules: Form Labels / Never Block Paste (paste is allowed: verified, no onPaste handler in text-area.tsx, text-input.tsx, field.tsx). Fix: add a documented secret mode (or a SecretField recipe) to TextArea and TextInput: autoComplete=off, autoCapitalize=none, autoCorrect=off, spellCheck=false, with a scripted check, and use it on the Onetime boards. Owner: Joseph Pons. Class: kit.
- Medium: The client's request flow is drawn in its happy state only: no empty-send error, sending progress, used-up or incomplete-link state (open). Where: canvas/OnetimeStates390, 820, 1440: /r/ is drawn as 'a client answering a request' and 'sent to Jiffi' only. Evidence: Section list of all three boards: Signed out, Link ready, A client answering a request, Sent to Jiffi, Secret gone (/v/), Download interrupted (/f/), My secrets empty and with entries. The shipped reference has, for the same page, an empty-send error ('Type the secret, or attach a file.', islands/answer-request.ts:165), a file over 250 MB error (:90), 'Could not send. Try again.' (:233), 'This request is used up' and 'This link is incomplete' (pages/r/index.astro:71-81), and screenshots r-checking, r-empty-send, r-broken, r-gone, file-uploading in scratchpad/onetime-shots. docs/2-screen-patterns.md States (Empty, Loading, Problems) and ui-ux-pro-max 'Error Messages', 'Loading Indicators', 'Empty States' require them. This is the flow a client meets on a phone with no account and nobody to ask, so the failure states carry the most weight. Owner: Joseph Pons. Class: brand only.
- Medium: A client with no account is shown a 'My secrets' link on the request and secret pages (open). Where: canvas/OnetimeStates* sections 'Request link (/r/)', 'sent to Jiffi', 'secret gone', 'download interrupted' (header nav 'Account'). Evidence: Rendered shot rules/shots/onetime-states-390.png columns 3 to 6: header shows 'My secrets' with no Sign in or Sign out. Keyboard path on the /r/ section reaches 'My secrets' before the form. The shipped reference renders that link hidden and shows it to signed-in staff only (components/Header.astro:16, data-staff-link hidden). product.json surfaces.onetime.users: 'clients answer and open links with no account'. A client following it lands on a staff page ('Saved in this browser...') with nothing for them, away from the one-time link they were answering. ui-ux-pro-max Navigation: predictable navigation, no dead ends; docs/2-screen-patterns.md 'No access' state. Owner: Joseph Pons. Class: brand only.
- Medium: Text / File / Request switches pages but is drawn as a SegmentedControl (radio group) inside a nav (open). Where: canvas/OnetimeCreate390, 820, 1440: nav[aria-label='Choose sharing mode'] > Jiffi.SegmentedControl. Evidence: Playwright on OnetimeCreate390.preview.html: the nav holds 0 links and 3 role=radio buttons (Request aria-checked=true), aria-current count 0; Tab lands on 'BUTTON[radio] Request (in nav)'. Arrow keys move the selection (SegmentedControl README Behaviour), so wired to routing each arrow press would leave the page. The three modes are separate pages in the shipped product, built as links with aria-current=page (onetime pages/index.astro:58-61). docs/2-screen-patterns.md 'Finding your way': SegmentedControl is for views of the same content. ui-ux-pro-max Navigation: deep links and predictable back. Fix on the board: links with aria-current (see R10 for the kit gap). Owner: Joseph Pons. Class: brand only.
- Medium: FileDrop states a size limit it cannot enforce: no maxSize, so an oversize file fails late (open). Where: components/FileDrop/README.md and starter/components/system/file-drop.tsx; used on the Onetime /r/ boards with description 'Any file, up to 250 MB'. Evidence: file-drop.tsx props: title, description, browseLabel, accept, multiple, error, onFiles, dragOver; no size prop, and the README's Behaviour turns away a wrong type or too many files only. The board promises 250 MB in the description; the shipped product had to check it in page code ('That file is over 250 MB. Send a smaller one.', islands/answer-request.ts:90). ui-ux-pro-max Forms: validate early, with the reason and the fix next to the control. A client on mobile data finds out after choosing (or uploading) a file. Fix: a maxSize prop checked on choose and drop, turned away through the existing polite error with the limit in words, plus a scripted check. Owner: Joseph Pons. Class: kit.
- Low: Placeholder gives an instruction, against the system's own writing rule (open). Where: canvas/OnetimeStates*: TextArea placeholder 'Type the password or secret here'. Evidence: DOM probe: placeholder='Type the password or secret here'. docs/1-writing.md:132 'Placeholders show an example, never the label or an instruction'; TextInput README Copy says the same. Copied from the shipped reference (pages/r/index.astro:43). The label above and the lede already say it; drop the placeholder (an example password would be worse). Owner: Joseph Pons. Class: brand only.
- Low: Link duration Select has no visible label, only a clock icon (open). Where: canvas/OnetimeCreate*: Jiffi.Select aria-label='How long the link lasts', value '5 days'. Evidence: rules/shots/onetime-create-390.png: clock icon then '5 days' with chevron; the name exists only as aria-label. TextInput/Select rule 'Put it in a Field, which names it'; ui-ux-pro-max 'Form Labels' (visible labels). Matches the shipped reference (components/ShareOptions.astro:42-47), so the board is faithful. Consider visible text such as 'Expires after' before the select. Owner: Joseph Pons. Class: reference.
- Low: Row actions in My secrets repeat one accessible name, and the irreversible delete has no drawn confirmation (open). Where: canvas/OnetimeStates* 'My secrets, with entries': List rows with Button 'Copy link' and danger Button 'Delete now'. Evidence: Board script: action: h(A.Button, {size:'sm', variant:'danger'}, 'Delete now') and h(A.Button, {size:'sm'}, 'Copy link') with no aria-label, while the IconButton beside them is named 'Remove [calm-otter] from this list'. With several rows a screen reader hears 'Delete now, button' for each. The shipped product names them 'Delete now: <label>' and confirms ('cannot be undone', islands/mySecrets.ts:285,313). docs/1-writing.md:53 destructive buttons say what goes; 2-screen-patterns Overlays: a dialog for what cannot be undone. Owner: Joseph Pons. Class: brand only.
- Low: Required fields carry no visible marker (system convention, not recorded as an accepted deviation) (open). Where: components/Field/README.md (required: 'no visible marker'); docs/1-writing.md:133. Evidence: ui-ux-pro-max ux 'Required Indicators' (Medium): mark required fields. The system marks optional fields instead, a defensible GOV.UK-style convention that meets the rule's intent when every unmarked field is required, but product.json 'accepted' records only side-tab. Record it as an accepted deviation with that reason so later gates stop re-raising it. Owner: Joseph Pons. Class: gate.
- Low: No kit component for a small set of sibling pages as links (route switch with aria-current) (open). Where: components/Tabs, components/SegmentedControl. Evidence: grep of Tabs/README.md and SegmentedControl/README.md for href|link|aria-current|route: no hits. The Onetime mode switch (R4) had no correct kit option, so the board reached for SegmentedControl. A link mode on Tabs or SegmentedControl (anchors, aria-current=page, no arrow-key selection) would close it. Owner: Joseph Pons. Class: kit.
- Low: No copy-to-clipboard pattern: Copy is the primary action of Link ready with no 'Copied' or failure feedback defined (open). Where: canvas/OnetimeStates* 'Create page, link ready' (primary Button 'Copy'); no kit or docs guidance. Evidence: grep -il copied over components/*/README.md and docs: no pattern. The shipped product shows 'Copied' and falls back to the visible button when auto-copy fails (islands/show-link-ready.ts:108-191). ui-ux-pro-max Feedback: confirm that an action happened. A recipe (button label swap or polite status, failure case) belongs in 2-screen-patterns Feedback. Owner: Joseph Pons. Class: kit.

## Accepted deviations

None.

Not used from product.json "accepted":

- side-tab on *: matches no finding this round

## Still open

- Craft P2: Designer annotation shipped as product copy under the My secrets list. Owner: Joseph Pons.
- Craft P2: 'Saved in this browser' is not true of the Requests list, and the empty state drops the qualifier. Owner: Joseph Pons.
- Craft P2: Client is told to verify who at Jiffi asked, but the page never says who. Owner: Joseph Pons.
- Craft P2: 'This secret is gone' gives no route for a recipient who never opened it. Owner: Joseph Pons.
- Craft P2: States boards omit the highest-stakes and in-progress moments. Owner: Joseph Pons.
- Craft P3: Character placed beside the Link ready title. Owner: Joseph Pons.
- Craft P3: Client-facing pages show the staff-only 'My secrets' link. Owner: Joseph Pons.
- Craft P3: Answer textarea placeholder is an instruction. Owner: Joseph Pons.
- Craft P3: Kit specimens break the kit's own writing rules. Owner: Joseph Pons.
- Craft P3: First-use My secrets uses the 'all caught up' pattern. Owner: Joseph Pons.
- Craft P3: Same action, two labels, and the empty page drops it from the header. Owner: Joseph Pons.
- Craft P3: Header navigation changes affordance by width. Owner: Joseph Pons.
- Craft P3: Link ready: primary 'Copy' does not name its link; 'Request another secret' carries an Undo icon. Owner: Joseph Pons.
- Craft P3: Two removal affordances on My secrets rows; 'Delete now' unconfirmed and unnamed. Owner: Joseph Pons.
- Craft P3: Sharing-mode switch wrapped in a navigation landmark. Owner: Joseph Pons.
- Craft P3: Menu specimen shows a disabled item with no reason. Owner: Joseph Pons.
- Craft P3: Dialog 'On a phone' specimen is drawn as the desktop dialog. Owner: Joseph Pons.
- Craft P3: Phone states board frame clips the Link ready column. Owner: Joseph Pons.
- Craft P3: Expiry select has no visible label. Owner: Joseph Pons.
- Rules High: No secret-entry pattern: the client's password field on a phone has autocorrect, autocapitalise and spellcheck on. Owner: Joseph Pons.
- Rules Medium: The client's request flow is drawn in its happy state only: no empty-send error, sending progress, used-up or incomplete-link state. Owner: Joseph Pons.
- Rules Medium: A client with no account is shown a 'My secrets' link on the request and secret pages. Owner: Joseph Pons.
- Rules Medium: Text / File / Request switches pages but is drawn as a SegmentedControl (radio group) inside a nav. Owner: Joseph Pons.
- Rules Medium: FileDrop states a size limit it cannot enforce: no maxSize, so an oversize file fails late. Owner: Joseph Pons.
- Rules Low: Placeholder gives an instruction, against the system's own writing rule. Owner: Joseph Pons.
- Rules Low: Link duration Select has no visible label, only a clock icon. Owner: Joseph Pons.
- Rules Low: Row actions in My secrets repeat one accessible name, and the irreversible delete has no drawn confirmation. Owner: Joseph Pons.
- Rules Low: Required fields carry no visible marker (system convention, not recorded as an accepted deviation). Owner: Joseph Pons.
- Rules Low: No kit component for a small set of sibling pages as links (route switch with aria-current). Owner: Joseph Pons.
- Rules Low: No copy-to-clipboard pattern: Copy is the primary action of Link ready with no 'Copied' or failure feedback defined. Owner: Joseph Pons.

## Sign-off

Signed off by Claude, run on Joseph Pons's behalf.
