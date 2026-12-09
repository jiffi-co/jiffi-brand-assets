# Chaos and Clarity in the product

In the brand book the characters tell Jiffi's story: chaos in, clarity out. In a product they tell people what state they are in. They are the only illustration on working screens, and they appear only at moments: welcome, waiting, done, all caught up, nothing found, something broken.

## Who they are here

- **Clarity** means things are clear, working or finished. It is the default.
- **Chaos** means the system's mess: a failed sync, a conflict, a broken connection. Never the person's own mistake, and never a person.
- **Both together** (`welcome`) tell the whole story in one picture, so they appear only at sign-in and first run.

## Poses

The poses match the modes of the Clarity Setup character pack, so a still in a design and a live scene in a product mean the same thing.

| Pose | The moment | Example copy | Where |
| --- | --- | --- | --- |
| `welcome` | Sign-in, first run | "Welcome back" | Sign-in panel, first-run page |
| `clarity` | Neutral: nothing wrong, no access, a quiet page | "You don't have access to payroll." | EmptyState |
| `working` | Waiting on another system | "Pulling this week's hours from Deputy" | LoadingState |
| `building` | Setting something up; nothing here yet | "No clients yet." | EmptyState, first setup step |
| `reading` | Help, docs, imports; nothing written yet | "No notes on this client yet." | EmptyState, help |
| `inspecting` | No results; a review in progress; not found | "No invoices match these filters." | EmptyState |
| `success` | Done, sent, live, setup finished | "You're live. Deputy and Xero are connected." | Setup finish, EmptyState |
| `calm` | All caught up | "All caught up. Nothing is waiting on you." | EmptyState on Home and queues |
| `chaos` | Could not load; sync failed; a conflict | "We couldn't load timesheets. Deputy is not responding." | EmptyState `page` or `section` |
| `face` | The assistant, the app icon, the favicon | | Avatar `assistant`, App icons |
| `chaos-face` | A broken connection's mark in a list | "Xero, disconnected" | ListRow lead, 24 to 40px |

## Sizes

| Use | Height |
| --- | --- |
| Full-page empty state | 180px (EmptyState `page`) |
| Empty state in a card or pane | 128px (`section`) |
| Narrow places, side panes | 88px (`compact`) |
| Waiting on a system | 120px (LoadingState) |
| Sign-in and first run | 220 to 280px |
| Faces | 24 to 40px as avatars and marks; never a full-body character under 72px |

## Rules

- **One character per screen.** Two moments never compete.
- **Only in EmptyState, LoadingState, sign-in, setup and help.** Never in tables, forms, dialogs, toasts, alerts, page headers or a busy dashboard, and never as decoration.
- **One more place: a result card.** When a screen ends in one result the person acts on next, the `success` pose can sit beside that card's title at 88px. Onetime's link card does this ("Send this link to the person who has the password", then "Your secret has arrived"). It is still the only character on the screen, it never moves into the page's own header, and on a phone it sits above the title. Decided in pd8.
- **Never recolour, flip, rotate, crop, squash or outline them**, never put words or speech bubbles on them, and never show them from behind. They stay yellow with their navy outlines in both themes.
- **Never mix the 3D stills and the flat drawings on one screen.**
- **Chaos never appears for a person's own mistake.** A form error is a Field error, not a character.
- **Always decorative.** `alt=""` or `aria-hidden`; the words beside them carry the meaning, so the screen works the same with the picture removed.

## 3D stills, flat drawings and live scenes

- **Product screens use the 3D stills** rendered from the jiffi-chaos-clarity-3d collection. The Character component carries them as WebP; the Characters asset group holds the PNG originals.
- **The flat drawings** (the brand repository's SVGs, `flat` on Character) are for product emails, printable reports and anywhere a 3D still cannot load.
- **Live 3D scenes** (CharacterScene and ClarityLogo from the Clarity Setup pack, and the Clarity star-jump loader) are for three places only: first run, a long-running job people watch, and a finish worth marking. Everywhere else, the still.

### Live scene budgets

- Load the renderer lazily and on the client only (in Next.js, a dynamic import with `ssr: false`). The still shows first and stays as the fallback if WebGL or the model fails.
- Use the pack's pinned Three.js (tested at 0.183.2). Each illustrated GLB stays under 2 MB and 60,000 triangles per character; the device pixel ratio is capped at 1.75; optional morphs and arms load only when asked for.
- Reduced motion shows the still. Offscreen scenes stop rendering and hidden tabs pause.
- A scene change takes `duration-scene` (1.25s), then rests. Nothing loops on a working screen except the loader while the work is real.
- The scenes announce nothing. Keep the status text and the actions in the surrounding interface (LoadingState already does).

## Where the files live

- **This system:** the Characters asset group (PNG stills, faces, flat SVGs) and the Character component.
- **The 3D collection** (private repository): `integrations/clarity-setup/public/characters/` holds the stills, faces from 16 to 1024px, favicons and GLBs; `integrations/clarity-setup/src/components/` holds the React wrappers; `docs/STAR-JUMP-LOADER.md` covers the loader.
- **In a Next.js product:** copy the stills you use into `public/characters/` and render them with `next/image` at explicit sizes. Only the sign-in picture gets `preload`.

## App icon and favicon

The app icon is Clarity's calm face on a navy rounded square (`clarity-app-icon-1024.png` in App icons). The favicon is the calm face at 64px, with the 32 and 16px sizes from the 3D collection. Product names never go inside the icon.
