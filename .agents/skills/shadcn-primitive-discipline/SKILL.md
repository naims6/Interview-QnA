---
name: shadcn-primitive-discipline
description: >-
  Use this skill whenever using, styling, or modifying shadcn/ui primitives
  (Button, Card, Badge, Input, Select, Dialog, Textarea, Progress) in
  src/components/ui/ or consuming them in features and pages. Prevents
  call-site className/cn() visual overrides so design changes propagate globally.
---

# shadcn/ui Primitive Discipline

All visual styling for reusable UI primitives lives in `src/components/ui/*.tsx` via `cva` variants—never scattered across call sites via `cn()`.

## Strict Rules

1. **No visual overrides at call sites:** When using `<Button>`, `<Card>`, `<Badge>`, `<Input>`, `<Select>`, `<Textarea>`, `<Dialog>`, or `<Progress>` outside `src/components/ui/`:
   - **Allowed in `className`:** Layout, sizing, and positioning only (`w-full`, `mt-4`, `ml-auto`, `shrink-0`, `flex-1`, `sm:w-auto`).
   - **Forbidden in `className`:** Colors (`bg-*`, `text-*`, `hover:bg-*`), borders (`border-*`, `rounded-*`), shadows (`shadow-*`), font weights/sizes, or internal padding (`px-*`, `py-*`, `p-*`).
2. **Use or extend `cva` variants in `src/components/ui/` instead:**
   - **`Button` (`button.tsx`):** `variant`: `default`, `soft`, `destructive`, `outline`, `secondary`, `ghost`, `link`, `unstyled`. `size`: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`.
   - **`Card` (`card.tsx`):** `variant`: `default`, `interactive`, `muted`, `ghost`, `unstyled`. `padding`: `default`, `compact`, `none`. Use `CardFooter` for aligned card actions.
   - **`Badge` (`badge.tsx`):** `variant`: `default`, `soft`, `secondary`, `success`, `warning`, `info`, `destructive`, `outline`.
   - If a new reusable visual treatment is needed, add a named `cva` variant inside `src/components/ui/*.tsx` using semantic tokens rather than overriding at call sites.
3. **No raw HTML controls:** Never write `<button>`, `<input>`, `<select>`, or `<textarea>` directly in features/pages—use the `src/components/ui/` primitive.
4. **Intentional exceptions only:** If a component truly requires a one-off visual treatment (e.g., a custom brand hero or video call tile), either:
   - Add `variant="unstyled"` to the primitive, or
   - Build a dedicated feature component instead of overriding a standard `Button`/`Card` with `cn()`.

## Verification

- Inspect any modified `<Button`, `<Card`, `<Badge`, or `<Input` usage: confirm `className` contains only layout/spacing utilities.
- Run `pnpm lint` and `pnpm build` after editing `src/components/ui/*` or call sites.
