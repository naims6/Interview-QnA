# Project Agent Guidelines (`agent.md`)

> Living ruleset for AI coding agents working on **Interview QnA**. Edit or expand sections as the project evolves.

---

## 1. Project Overview & Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (`strict: true`)
- **UI & Styling:** React 19, Tailwind CSS v4, Radix UI / shadcn (`src/components/ui`), `lucide-react`, `next-themes`
- **Package Manager:** `pnpm`
- **Path Alias:** `@/*` maps to `./src/*`

---

## 2. Project Structure

```text
src/
├── app/                  # Next.js App Router routes & global styles
│   ├── fullstack/        # Fullstack track routes
│   ├── devops/           # DevOps track routes
│   ├── ai-engineer/      # AI Engineer track routes
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/           # Shared domain & layout components
│   ├── ui/               # Reusable UI primitives (shadcn/Radix)
│   ├── DocShell.tsx
│   ├── Sidebar.tsx
│   ├── Breadcrumb.tsx
│   ├── CareerOverviewPage.tsx
│   ├── TechOverviewPage.tsx
│   ├── TechQnAPage.tsx
│   ├── PageNav.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── data/                 # Typed Q&A content & registries
│   ├── types.ts          # Shared interfaces (CareerTrack, TechTopic, QuestionItem, etc.)
│   ├── index.ts          # Central data exports & lookup helpers
│   ├── fullstack/
│   ├── devops/
│   └── ai-engineer/
└── lib/
    └── utils.ts          # Shared helpers (e.g., `cn`)
```

---

## 3. Core Engineering Rules

### Code Reusability & DRY

- **Reuse before creating:** Check `src/components/`, `src/components/ui/`, `src/lib/utils.ts`, and `src/data/` before writing new components or utilities.
- **No duplicated track logic:** Route pages under `src/app/<track>/` should share layout and rendering components (`DocShell`, `CareerOverviewPage`, `TechOverviewPage`, `TechQnAPage`) and differ only by data/configuration.
- **Extract shared helpers:** If logic or UI patterns appear in two or more places, extract a parameterized helper or component rather than copy-pasting.

### Component & Architecture Design
- **Server Components by default:** Keep App Router pages and data-driven components as Server Components. Add `"use client"` only when hooks, browser APIs, or interactive state are required, and keep client boundaries small.
- **Single responsibility:** Keep components and functions small, focused, and shallowly nested. Prefer early returns over deep `if/else` chains.
- **Clean props:** Define explicit TypeScript interfaces for component props; avoid spreading arbitrary unknown props unless wrapping a UI primitive.

### TypeScript & Data Integrity

- **Strict typing:** Never use `any` or `@ts-ignore` to silence type errors. Use `unknown` with proper narrowing when needed.
- **TSConfig integrity:** Do not add deprecated `"esModuleInterop": true` to `tsconfig.json`.
- **Single source of truth for types:** Define and extend shared content schemas (`CareerTrackId`, `TechTopic`, `TechSection`, `QuestionItem`, `AnswerBlock`) in `src/data/types.ts`.
- **Consistent imports:** Always use the `@/` alias for cross-directory imports inside `src/`.

### Styling & UI Consistency

- **Tailwind + `cn()`:** Use Tailwind utility classes and the `cn()` helper from `@/lib/utils` for conditional or merged class names.
- **Theme-aware styling:** Support both light and dark modes (`next-themes`) using semantic CSS/Tailwind theme tokens rather than hardcoded colors.
- **Accessibility:** Use semantic HTML and existing Radix/shadcn primitives in `src/components/ui/` for interactive controls, menus, and navigation.
- **Prefer shadcn/ui:** Always use `shadcn` components from `src/components/ui/` (and install new ones via `npx shadcn@latest add <component>` when needed) instead of raw HTML `<button>`, `<input>`, or custom modal/dialog markup.

### Content & Routing Conventions

- **Adding Q&A content:** Place new topic data under `src/data/<track>/`, conform strictly to `TechTopic` / `TechSection` / `QuestionItem`, and register it in `src/data/index.ts`.
- **Unique identifiers:** Keep `slug` values URL-safe (kebab-case) and ensure every `QuestionItem.id` is unique within its topic/section.

---

## 4. Workflow & Verification

- **Minimal, scoped changes:** Only modify files directly related to the task. Preserve existing unrelated comments, formatting, and behavior.
- **Verify after edits:** Run checks before finishing any code change:
  - `pnpm lint` — ensure zero ESLint errors or warnings.
  - `pnpm build` — confirm TypeScript compilation and Next.js production build succeed.
- **No dead code:** Remove unused imports, variables, or temporary debug logs before completing work.
