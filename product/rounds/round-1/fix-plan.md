# Round 1 fix plan

Written before any round 1 fix, from `gates.json`, `craft/critique.json` and `rules/rules.json`. Each line says what happens to the finding before round 2. Owner for all: Joseph Pons (run on his behalf, 9 December 2026).

## Machine gates

| Finding | Plan |
| --- | --- |
| Drift: 3 board heights | Fixed in round 1 (heights synced; drift 0). |
| Detector: 93 side-tab on the rail's selected nav item | Accepted in product.json: it is the WCAG 1.4.11 state indicator. Kit finding, reported to Brandi. |
| Detector: 12 nested-cards on Onetime states boards | Fixed in round 1 (board containers no longer cards). |
| Checks: Dialog, Escape with a menu inside | Open, kit. The menu close hand-off was patched for the confirmation case; this one still times out. Report to Brandi with the failing check. |
| Checks: Menu, focus into a confirmation | Open, kit. Same. |
| Canvas runtime | Not run: the runtime file needs a signed-in session to download. Recorded. |

## Product (onetime, PR #26), so the reference build is right first

- C3: the caution on /r/ becomes something a client can act on, without naming the requester (the request carries no name): "Only send it if you were expecting this from someone at Jiffi. Not sure? Call them before you send it."
- C4: "This secret is gone" adds "If you didn't open it, tell the person who sent it: someone else may have."
- C2: My secrets says what is stored where: sent secrets in this browser, requests with your Jiffi sign-in.
- C8 / R6: placeholders stop giving instructions.
- C11: one label for creating a secret everywhere.
- C13: "Copy link" not bare "Copy"; no Undo icon on "Request another secret".
- C14 / R8: Delete now names what it deletes in its accessible name.
- C10: first use of My secrets is "Nothing here yet" (building), not "all caught up".

## Boards (Onetime*, generator script)

- C1 remove the designer note. C5 / R2 add the missing states: secret arrived with the open-once confirmation, passphrase, answer received and expired rows, used up, encrypting and uploading, the empty-send error, the 250 MB error, could not send, incomplete link.
- C7 / R3 no My secrets for clients. R4 / C15 the mode switch drawn as links with aria-current, outside a nav landmark. C12 one header link style at every width. C19 / R7 a visible label for expiry. C18 phone states board tall enough.
- C6: recorded decision: the success character beside the Link ready title is the onetime build's choice (outcome screen, one character), kept; 4-characters.md gains the case.

## Kit

- R1 (High): a `secret` prop on TextInput and TextArea: autoComplete off, autoCapitalize none, autoCorrect off, spellCheck false; a scripted check; used on the /r/ board.
- R5 (Medium): FileDrop `maxSize` that turns a file away with the reason; a scripted check.
- Open, P3 / Low, reported to Brandi: C9 specimen copy, C16 disabled reason, C17 phone dialog specimen, R10 Tabs/SegmentedControl as links, R11 a copy-to-clipboard pattern, R9 record the required-field convention (accepted in product.json).
