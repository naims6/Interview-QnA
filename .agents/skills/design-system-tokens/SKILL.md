---
name: design-system-tokens
description: >-
  Use this skill whenever creating or updating UI, themes, CSS variables,
  colors, typography, or surface hierarchy in the frontend app. Enforces
  semantic design tokens from globals.css and prevents hardcoded colors or
  generic AI-slop styling.
---

# Design System Tokens

Keep the entire application anchored to the semantic tokens defined in `src/app/globals.css`.

## Core Token Rules

1. **Follow the 80 / 15 / 5 color rule:**
   - **80% Neutral Surfaces:** `bg-background` (canvas), `bg-card` (elevated surface), `border-border` (crisp 1px separation).
   - **15% Muted Hierarchy:** `bg-muted` / `bg-secondary`, `text-muted-foreground`.
   - **5% Intentional Color:** `bg-primary` / `text-primary` for primary CTAs and active states, plus semantic status tokens (`success`, `warning`, `info`, `destructive`) only when communicating real state.
2. **Never hardcode colors** (`#hex`, `rgb()`, `bg-blue-500`, `text-slate-600`, `border-gray-200`) in `src/features/**` or `src/components/**`. Always use semantic Tailwind tokens mapped in `src/app/globals.css`:
   - **Surfaces:** `bg-background`, `bg-card`, `bg-muted`, `bg-secondary`, `bg-popover`.
   - **Text:** `text-foreground`, `text-muted-foreground`, `text-primary`, `text-destructive`, `text-success`, `text-warning`, `text-info`.
   - **Borders & Rings:** `border-border`, `border-input`, `ring-ring`.
   - **Navigation & Chrome:** `bg-header-bg`, `bg-sidebar`, `text-sidebar-foreground`, `bg-code-bg`.
3. **Respect the typography system:**
   - Body and UI controls use `font-sans` (`Lato`).
   - Editorial/reading headings use `font-serif` (`Roboto Slab`) only where deliberate hierarchy is needed.
   - Code snippets and technical values use `font-mono`.
4. **Preserve light & dark parity:** Every new token added to `:root` in `src/app/globals.css` must also have a corresponding `.dark` definition and `@theme inline` mapping.
5. **Restrained elevation:** Prefer crisp `1px` `border-border` separation and subtle surface shifts (`bg-background` -> `bg-card`) over heavy drop shadows or blur effects.

## Verification

- Search modified files for raw Tailwind color scales (`bg-(slate|gray|zinc|neutral|blue|indigo|purple|emerald|red)-[0-9]`) or hex literals. Replace any matches with semantic tokens.
- Run `pnpm build` to confirm Tailwind v4 compiles all token classes cleanly.
