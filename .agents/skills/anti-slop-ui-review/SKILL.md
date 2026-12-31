---
name: anti-slop-ui-review
description: >-
  Use this skill before completing any new page, component, modal, or visual
  redesign. Combines high-craft frontend design aesthetics with a strict
  anti-slop UI/UX quality pass for Career Track.
---

# Frontend Design & Anti-Slop UI/UX Review

Apply these aesthetic and UX principles before finalizing any UI work so the app feels intentionally crafted for 2027 rather than generic AI-generated SaaS.

## 1. Intentional Aesthetic Direction

- **Editorial-meets-studio clarity:** Treat Career Track as a calm, high-focus engineering workspace. Let typography, crisp `1px` borders, and generous negative space carry the design instead of decorative chrome.
- **Asymmetry & focal point:** Every page needs one clear visual anchor (hero headline, active lesson, or focused interview studio). Avoid uniform, repetitive 3-column icon-box grids when a stronger hierarchy fits better.
- **Restrained color ("little bit when necessary"):** Keep ~80% of the viewport neutral (`bg-background`, `bg-card`, `border-border`). Use `primary` for the single main action and semantic tints (`success`, `warning`, `info`, `destructive`) strictly for real status.

## 2. Typography & Visual Hierarchy

- **Crisp hierarchy:** Use tight tracking (`tracking-tight`) on page/section headings, clear size contrast between titles and metadata, and comfortable reading line-height (`leading-relaxed`) on Q&A prose.
- **Max 2–3 text levels per card:** Title, concise muted description/meta, and body. Never stack multiple pill badges, decorative emojis, or redundant icons inside headings or buttons.
- **One primary action per view/section:** Only one `Button` uses `variant="default"` per card, toolbar, or dialog footer. Secondary actions use `outline`, `secondary`, `soft`, or `ghost`.

## 3. Motion & Surface Restraint

- **Purposeful micro-interactions only:** Use subtle, fast state transitions (`transition-colors duration-150`, `Card variant="interactive"`).
- **No gratuitous AI slop:** Never add neon glows, multi-stop rainbow gradients, fake glassmorphism (`backdrop-blur` on opaque cards), or bouncing/pulsing animations unless functionally required (e.g., live recording indicator).

## 4. Layout, States & Accessibility

- **Mobile-first breathing room:** Use compact outer padding on mobile (`px-3 sm:px-5 lg:px-8`) and consistent vertical rhythm (`space-y-4` or `space-y-6`). Long headings must wrap cleanly without crowding action icons.
- **Aligned grids:** Cards in a grid must share consistent padding (`Card padding="compact"` or `default`) and bottom-aligned footers (`mt-auto` on `CardFooter`).
- **Complete states:** Handle loading (skeletons), empty (clear message + single next action), and error (clear recovery action) states cleanly, with visible `focus-visible` rings in both light and dark modes.

## Verification

- Review the rendered JSX/TSX against every item above and fix any violations before reporting completion.
- Run `pnpm lint` and `pnpm build` in `frontend/`.
