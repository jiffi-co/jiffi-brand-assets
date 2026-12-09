---
name: jiffi-brand
description: "Apply and enforce the Jiffi brand: colour, typography, spacing, voice and logo rules. Use whenever writing, designing or reviewing anything that carries the Jiffi name: web pages, product UI, decks, documents, social posts, email or ads. Trigger on \"Jiffi\", \"on brand\", \"brand guidelines\", \"jiffi style\", or when the work is clearly for Jiffi even without being told."
---

# Jiffi brand

The full system lives at `brand/brand.json`. This file is the
short version: enough to get the work right, and enough to know when to go and read the long one.

## Before you make anything

Load the tokens rather than retyping values. `brand/tokens/tokens.css` defines every colour,
size, radius and duration below as a custom property, in both themes. Reaching past a semantic
token into a raw ramp step is how a design system stops being one.

## Colour

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page | `--surface-page` | #FCFCFD | #111111 |
| Body text | `--text-primary` | #303033 | #ECECF0 |
| Secondary text | `--text-secondary` | #6F7075 | #B3B4BA |
| Brand solid | `--accent-solid` | #0F063C | #0F063C |
| Button fill | `--accent-solid-strong` | #0F063C | #0F063C |
| Focus ring | `--focus-ring` | #0F063C | #A9AFE8 |

Rules that are not negotiable:

- Filled controls use `--accent-solid-strong`, not `--accent-solid`. The raw brand colour gives a
  label only Lc -107.04, which is short of what a button needs.
- Status is never carried by colour alone. Every success, warning and error state needs an icon and
  a word as well, because success and danger are close together for the most common colour vision
  deficiencies.
- Body text clears WCAG 2.2 AA (4.5:1) in both themes. Measured, not assumed: see the contrast table in the brand book, and re-measure anything you add.

## Typography

- Display: **Simula**
- Body: **Satoshi**
- Mono: **[not set]**

A major-third scale from 16px.
Use the named steps (`--text-sm` through `--text-4xl`), never an arbitrary size. Body copy sits at
68ch so lines stay in the comfortable range.

Do not reach for Inter, Roboto, Arial, system-ui, -apple-system or any other default stack. If one is
genuinely right here, say why next to it: `/* anti-slop-waiver: the reason */`. A waiver with no
reason is reported as its own finding. If a face is missing, say so rather than substituting one.

## Shape, space and motion

- Radius stance: **soft**. The quiet default for product UI.
- Spacing: 4px base. Use `--space-*` tokens, named by pixel value.
- Motion: **restrained**. Short, functional transitions. Nothing announces itself. Honour `prefers-reduced-motion`.

## Illustration

Two hand-drawn yellow characters with navy outlines, Chaos (spiky, worried) and Clarity (round, calm, with a star). Playful and professional variants.

The finished library is 20 drawings, in these sets: Characters, Professional, Playful. The files are in `characters/svg`, `illustrations/professional/svg`, `illustrations/playful/svg`, and `identity.illustration.library` in brand.json lists every one. Use a drawing from the library before drawing a new one. A new one is drawn to the style above and recorded with `brandi illustration add <file> --set "<the set>"`.

## Voice

- **Plain-speaking**, not corporate waffle. Say it straight, short sentences
- **Problem-poking**, not blame. Name the awkward truth, then the fix
- **Confident**, not chest-beating. Know it, share it generously
- **Warm**, not gushing. Talk like a person, use we and you

Never write: "leverage", "synergy", "paradigm", "holistic", "ecosystem", "utilise", "facilitate", "streamline", "best-in-class", "thought leadership", "disrupt", "innovative", "scalable solution", "deep dive", "touch base", "circle back", "move the needle", "low-hanging fruit".

Copy is design material, not decoration. Name things by what a person controls, not by how the
system is built. Errors say what happened and what to do next; they do not apologise and they are
never vague. An empty state is an invitation to act.

## Checking your own work

Run this before you call anything done. The first block finds the command wherever the Brandi
plugin is installed, so it works in a session where the plugin is not enabled and `brandi` is
not on PATH:

```bash
A="$(command -v brandi || true)"
[ -z "$A" ] && A="$(ls -d "$HOME"/.claude/plugins/cache/*/brandi/*/bin/brandi 2>/dev/null | sort -V | tail -1)"
[ -z "$A" ] && A="$(ls -d "${CODEX_HOME:-$HOME/.codex}"/plugins/cache/*/brandi/*/bin/brandi 2>/dev/null | sort -V | tail -1)"
[ -z "$A" ] && echo "Brandi is not installed on this machine. Install the plugin, then run this again." >&2
```

```bash
"$A" check <paths>
```

It reports off-palette colours, off-brand typefaces, banned vocabulary and the patterns that make
output look machine-generated. It reports; it does not edit. Fix what it finds, or record a
deliberate exception in the decision log rather than letting the system quietly drift.

It skips what Brandi generated from the brand (the sheets, the book, the token files), because
holding those against the brand is only checking its own arithmetic, and the misuse pages are
deliberately wrong. Anything you or Claude authored is checked.

It groups by rule first and prints the worst forty findings; `--limit N` shows more. If a run
returns thousands, the target is almost certainly wider than the brand: vendored code, generated
files and third-party templates are not yours to hold to it. Point it at the files that carry the
brand, and work rule by rule rather than line by line.

## Before it goes out

```bash
"$A" validate --dir brand/canvas
```

That checks the artboards will render, and separately whether the brief and the deliverable agree:
a logo variant documented but never drawn, a favicon pointing at nothing, an art direction written
and no image anywhere, an application named in the brief and never shown. Those are the
contradictions a client finds while you are still presenting.

## When the brand needs to change

It will. Extending a system is normal; drifting is not. The difference is a record. Add the decision
and the reason to `governance.decisions` in brand.json, bump `meta.version`, and regenerate the
tokens. A change nobody wrote down becomes an inconsistency the next person has to guess about.
