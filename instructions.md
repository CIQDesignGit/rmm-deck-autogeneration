# Prototyping instructions

Working rules for anyone — human or AI agent — building in this repo. Read `product-context.md` first for what this prototype is; this file is about how to build it.

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- `@ciq-dev/ciq-design-system` — the default source for styling and components
- shadcn/ui — fallback only, for primitives the design system doesn't (yet) export

```tsx
// Once, in the root layout, above any other global stylesheet:
import "@ciq-dev/ciq-design-system/styles";
```

```tsx
// Everywhere else, import components from the single export surface:
import { Button, Input, Badge } from "@ciq-dev/ciq-design-system";
```

## Rule 1 — Design system first, always

Default to `@ciq-dev/ciq-design-system` tokens, variables, and components for every screen and every element. Before building anything from scratch, check whether the design system already has it.

Only design something new when either of these is true:
- the design system genuinely has no component or token for this need, or
- you were specifically asked to design something new/custom.

When you do need a primitive the design system doesn't export, pull it from shadcn/ui and re-skin it with the design system's tokens (colors, radius, shadows, type scale) below — never ship an unstyled or default-shadcn-themed component next to design-system components. Don't introduce new hues, spacing values, or radii that aren't in the token set; extend, don't invent.

## Rule 2 — Minimal blast radius

Don't touch code or components outside what the requested change actually requires. A request to fix one component's spacing is not license to refactor its neighbors, rename shared files, or "clean up while you're in there." If you notice something else that looks wrong, mention it — don't fix it unasked. Prefer the smallest diff that correctly satisfies the request.

## Rule 3 — Every screen answers to UX heuristics and visual design principles

Before considering a screen done, check it against these (grounded in Nielsen's heuristics, Gestalt principles, and CommerceIQ's own design principles):

- **Ruthless reduction** — every element must justify its existence; one obvious primary action per screen.
- **Clear intent first** — the user's key question should be answerable within ~3 seconds; headlines state conclusions, not labels.
- **Strong visual hierarchy** — biggest/highest-contrast = most important; use spacing and type, not borders and boxes, to organize.
- **Predictable patterns** — reuse existing patterns over local optimization; this matters especially for how AI actions are reviewed, approved, and undone.
- **Default over choice** — smart defaults and pre-filled states beat blank slates and configuration.
- **Information density with restraint** — dense is fine, cluttered isn't; use tables when precision matters, charts when trend matters, never both for the same point.
- **Visibility of system status** — anything the AI agent is doing (fetching, thinking, running a tool) needs a visible state; never leave the user guessing.
- **User control and freedom** — any AI or user action needs a clear undo/cancel/override path.
- **Error prevention over recovery** — confirm before destructive or high-impact actions.
- **Match system to real world** — use the user's domain language (revenue, SKUs, Buy Box), not implementation language (queries, payloads).
- **Helpful error messages** — say what happened, why, and what to do next; never "something went wrong."

Avoid the known anti-patterns: modals for non-critical decisions, a chart for two numbers, fake precision (unnecessary decimal places), configuration creep, AI answers that hedge or over-explain before getting to the point, and color as the only signal (always pair it with an icon or label).

## Design token quick reference

Use these through the design system's exports/classes rather than hardcoding hex values wherever possible; this table is here so you're not guessing.

**Color**
- Brand purple (primary action, RCA/task agent "Blake"): 50 `#f5f3ff` · 100 `#ede9fe` · 200 `#ddd6fe` · 400 `#a78bfa` · 600 `#7c3aed` · 700 `#6d28d9` · 800 `#5b21b6`
- Success green (context/content agent "Jessica"): 50 `#ecfdf3` · 100 `#dcfae6` · 200 `#abefc6` · 300 `#75e0a7` · 600 `#079455`
- Slate (structure/borders/backgrounds): 100 `#f1f5f9` · 200 `#e2e8f0` · 300 `#cbd5e1` · 900 `#0f172a`
- Text: primary `#020617` · secondary `#334155` · tertiary `#64748b`
- Never mix the purple (task) and green (context) families within a single agent interaction thread.

**Typography** — Inter. `text-xs` 12px/16px, `text-sm` 14px/20px, `text-base` 16px/24px. Never go below 12px, even in dense layouts.

**Spacing** — 4, 6, 8, 12, 16, 24, 44px (spacing/1 through spacing/11).

**Radius** — `rounded-md` (6px) buttons/dropdowns · `rounded-lg` (8px) feedback cards · `rounded-xl` (14px) primary containers/inputs · `rounded-2xl` (16px) message bubbles (one corner sharp, per the design system's bubble convention).

**Shadows** — `shadow/xs` for cards/dropdowns/inputs, `shadow/sm` for elevated context cards. Keep shadows restrained; depth comes from layering (page → content → cards → active input → overlays), not heavy shadows.
