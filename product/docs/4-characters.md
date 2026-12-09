# Chaos and Clarity in the product

In the brand book the characters tell Jiffi's story: chaos in, clarity out. In a product they tell people what state they are in. They are the only illustration on working screens, and they appear only at moments: welcome, waiting, done, all caught up, nothing found, something broken.

## Who they are here

- **Clarity** means things are clear, working or finished. It is the default.
- **Chaos** means the system's mess: a failed sync, a conflict, a broken connection. Never the person's own mistake, and never a person.
- **Both together** tell the whole story in one picture. That is a scene from the illustration library (`illustrations/playful/svg/clarity-and-chaos.svg`), for marketing, email and print, not a product state.

## Poses

**2D is the default.** Product screens use the brand's own flat drawings, `characters/svg/clarity-standing.svg` and `characters/svg/chaos-standing.svg`, yellow with navy outlines. They are what the Character component draws (`product.json` `brand.character.poses`). Decided by Joseph on 10 Dec 2026 (pd5).

| Kit state | Drawing | The moment | Example copy |
| --- | --- | --- | --- |
| `welcome` | Clarity standing | Sign-in, first run | "Welcome back" |
| `working` | Clarity standing | Waiting on another system | "Pulling this week's hours from Deputy" |
| `done` | Clarity standing | Done, sent, live, setup finished | "You're live. Deputy and Xero are connected." |
| `caught-up` | Clarity standing | All caught up | "All caught up. Nothing is waiting on you." |
| `nothing-found` | Clarity standing | No results; not found | "No invoices match these filters." |
| `help` | Clarity standing | Help, docs, imports | "No notes on this client yet." |
| `needs-person` | Chaos standing | Something only a person can fix | "Xero needs you to sign in again." |
| `could-not-load` | Chaos standing | Could not load; sync failed; a conflict | "We couldn't load timesheets. Deputy is not responding." |

The words carry the difference between states that share a drawing. Never redraw, pose or crop the drawings to make more.

### 3D, on request only

The template's 3D stills (the jiffi-chaos-clarity-3d collection; copies in `product/brand/characters/*.webp`) are **not used unless someone asks for them** for a specific product or surface. When they are, record it as that product's own decision, use them for every character on that product, and never mix them with the 2D drawings on one screen. Their poses, for when that happens:

| Pose | The moment |
| --- | --- |
| `clarity` | Neutral: nothing wrong, no access, a quiet page |
| `working` | Waiting on another system |
| `building` | Setting something up; nothing here yet |
| `reading` | Help, docs, imports; nothing written yet |
| `inspecting` | No results; a review in progress; not found |
| `success` | Done, sent, live, setup finished |
| `calm` | All caught up |
| `chaos` | Could not load; sync failed; a conflict |
| `face` / `chaos-face` | The assistant's avatar; a broken connection's mark in a list |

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
- **Never mix 2D and 3D on one screen.** 2D is the default; 3D only where it was asked for.
- **Chaos never appears for a person's own mistake.** A form error is a Field error, not a character.
- **Always decorative.** `alt=""` or `aria-hidden`; the words beside them carry the meaning, so the screen works the same with the picture removed.

## 2D drawings, 3D stills and live scenes

- **Product screens, emails, printable reports and docs use the 2D drawings.** That is the default everywhere.
- **3D stills** are on request only, as above.
- **Live 3D scenes** (CharacterScene and ClarityLogo from the Clarity Setup pack, and the Clarity star-jump loader) are also on request only, and even then for three places: first run, a long-running job people watch, and a finish worth marking.

### Live scene budgets

- Load the renderer lazily and on the client only (in Next.js, a dynamic import with `ssr: false`). The still shows first and stays as the fallback if WebGL or the model fails.
- Use the pack's pinned Three.js (tested at 0.183.2). Each illustrated GLB stays under 2 MB and 60,000 triangles per character; the device pixel ratio is capped at 1.75; optional morphs and arms load only when asked for.
- Reduced motion shows the still. Offscreen scenes stop rendering and hidden tabs pause.
- A scene change takes `duration-scene` (1.25s), then rests. Nothing loops on a working screen except the loader while the work is real.
- The scenes announce nothing. Keep the status text and the actions in the surrounding interface (LoadingState already does).

## Where the files live

- **This system:** the 2D drawings in `characters/svg` (PNG in `characters/png`), the Character component, and the 3D stills kept for requests in `product/brand/characters`.
- **The 3D collection** (private repository): `integrations/clarity-setup/public/characters/` holds the stills, faces from 16 to 1024px, favicons and GLBs; `integrations/clarity-setup/src/components/` holds the React wrappers; `docs/STAR-JUMP-LOADER.md` covers the loader.
- **In a product:** the Character component inlines the 2D drawings, so there is nothing to copy. A product that asked for 3D copies the stills it uses into `public/characters/` and renders them at explicit sizes; only the sign-in picture gets `preload`.

## App icon and favicon

The app icon is Clarity's calm face on a navy rounded square (`clarity-app-icon-1024.png` in App icons). The favicon is the calm face at 64px, with the 32 and 16px sizes from the 3D collection. Product names never go inside the icon.
