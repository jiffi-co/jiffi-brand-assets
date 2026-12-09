# Round 1 rules review (ui-ux-pro-max)

Gate: FAIL. 1 High, 4 Medium open (bar: none). Full findings with evidence in rules.json; screenshots in shots/.
Method: single-context subagent; ui-ux-pro-max rules engine only (search.py --domain ux: forms, touch, animation, a11y, feedback, navigation); Playwright probes on round-1 preview pages (touch and reduced motion); boards compared with shipped onetime frontend/src.

Open High/Medium:
- R1 High (kit): no way to mark a field as a secret (autocomplete, autocapitalize, autocorrect, spellcheck left at defaults on the /r/ board); the shipped page sets all four.
- R2 Medium (brand only): /r/ flow drawn only on its happy path; missing empty-send error, progress, >250 MB error, could not send, used up, incomplete link.
- R3 Medium (brand only): clients see "My secrets" on /r/, /v/, /f/ boards; shipped build shows it to staff only.
- R4 Medium (brand only): Text/File/Request drawn as SegmentedControl (radios); shipped uses links with aria-current.
- R5 Medium (kit): FileDrop has no size limit.

Open Low: R6 placeholder as instruction; R7 Select with no visible label (reference); R8 same accessible names per row and no delete confirmation drawn; R9 required-field convention not recorded as accepted (gate); R10 Tabs/SegmentedControl cannot be links (kit); R11 no copy-to-clipboard pattern (kit).

Checked and clean: touch targets, paste allowed, SignInFields, reduced motion (loaders slow by design), Toast timers and focus, Field errors.
