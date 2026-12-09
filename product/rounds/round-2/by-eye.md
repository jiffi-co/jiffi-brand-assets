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
