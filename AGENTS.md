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
├── app/                      # Next.js App Router (thin routing & layouts only)
│   ├── (auth)/               # Auth route group (/login, /register)
│   ├── (interview-prep)/     # Interview prep tracks (/fullstack, /devops, /ai-engineer)
│   ├── job-tracker/          # Job Tracker route
│   ├── stories/              # Stories routes
│   ├── about/, privacy/, terms/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── features/                 # Feature-based modules (components, hooks, data, lib)
│   ├── auth/                 # AuthForm, UserMenu, AuthContext, demo-users
│   ├── interview-prep/       # TrackShell, Sidebar, Breadcrumb, PageNav, Q&A pages & data/
│   ├── job-tracker/          # JobTrackerWorkspace, dialogs, useJobApplications, storage, data/
│   └── stories/              # StoriesHub, StoryCard, StoryReader, data/
├── components/               # Truly shared app-wide UI & layout
│   ├── ui/                   # Reusable UI primitives (shadcn/Radix)
│   ├── AppHeader.tsx
│   ├── Footer.tsx
│   ├── HomePortal.tsx
│   ├── InfoPageShell.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
└── lib/
    └── utils.ts              # Shared helpers (e.g., `cn`)
```

---

## 3. Core Engineering Rules

### Code Reusability & DRY

- **Reuse before creating:** Check `src/components/`, `src/components/ui/`, `src/lib/utils.ts`, and `src/data/` before writing new components or utilities.
- **No duplicated track logic:** Route pages under `src/app/(interview-prep)/<track>/` should share layout and rendering components (`TrackShell`, `CareerOverviewPage`, `TechOverviewPage`, `TechQnAPage`) and differ only by data/configuration.
- **Extract shared helpers:** If logic or UI patterns appear in two or more places, extract a parameterized helper or component rather than copy-pasting.

### Component & Architecture Design
- **Server Components by default:** Keep App Router pages and data-driven components as Server Components. Add `"use client"` only when hooks, browser APIs, or interactive state are required, and keep client boundaries small.
- **Single responsibility:** Keep components and functions small, focused, and shallowly nested. Prefer early returns over deep `if/else` chains.
- **Clean props:** Define explicit TypeScript interfaces for component props; avoid spreading arbitrary unknown props unless wrapping a UI primitive.

### TypeScript & Data Integrity

- **Strict typing:** Never use `any` or `@ts-ignore` to silence type errors. Use `unknown` with proper narrowing when needed.
- **TSConfig integrity:** Do not add deprecated `"esModuleInterop": true` to `tsconfig.json`.
- **Single source of truth for types:** Define and extend shared content schemas (`CareerTrackId`, `TechTopic`, `TechSection`, `QuestionItem`, `AnswerBlock`) in `src/features/interview-prep/data/types.ts`.
- **Consistent imports:** Always use the `@/` alias for cross-directory imports inside `src/`.

### Styling & UI Consistency

- **Tailwind + `cn()`:** Use Tailwind utility classes and the `cn()` helper from `@/lib/utils` for conditional or merged **layout** class names (`w-full`, `mt-4`, `shrink-0`, `gap-2`).
- **No visual overrides on `shadcn/ui` primitives:** Never override colors, borders, shadows, radius, or internal padding on `src/components/ui/` components (`Button`, `Card`, `Badge`, `Input`, `Select`, `Dialog`, etc.) via `className` or `cn()` at call sites. If a new visual style is needed, add a named `cva` variant inside `src/components/ui/*.tsx` so changes propagate app-wide.
- **Theme-aware styling:** Support both light and dark modes (`next-themes`) using semantic CSS/Tailwind theme tokens from `src/app/globals.css` rather than hardcoded colors.
- **Next.js `<Image>` only:** Never use raw HTML `<img>` elements; always use `Image` from `next/image` with explicit `width`/`height` (and `unoptimized` when rendering arbitrary user-supplied URLs).
- **Prefer `shadcn/ui`:** Always use `shadcn` components from `src/components/ui/` (`Button`, `Card`, `Badge`, `Progress`, `Input`, `Select`, `Dialog`, `Textarea`, and install new ones via `npx shadcn@latest add <component>` when needed) instead of raw HTML `<button>`, `<input>`, or custom card/progress/modal markup.
- **Mobile-first spacing:** Keep horizontal padding compact on small screens (`px-3` on outer shells and `px-3` inside cards, scaling up at `sm:px-5` / `sm:px-8`) and avoid crowding multiple action icons beside long headings on mobile so text never wraps into cramped lines.
- **Accessibility:** Use semantic HTML and existing Radix/shadcn primitives in `src/components/ui/` for interactive controls, menus, and navigation.

### Content & Routing Conventions

- **Adding Q&A content:** Place new topic data under `src/features/interview-prep/data/<track>/`, conform strictly to `TechTopic` / `TechSection` / `QuestionItem`, and register it in `src/features/interview-prep/data/index.ts`.
- **Unique identifiers:** Keep `slug` values URL-safe (kebab-case) and ensure every `QuestionItem.id` is unique within its topic/section.
- **Next.js `cacheComponents` & Dynamic Route `params`:** `next.config.ts` has `cacheComponents: true` enabled. Never `await params` (or `searchParams`, `cookies()`, `headers()`) directly inside a top-level `export default async function Page(...)` — doing so causes a Next.js runtime/PPR error (`Uncached data was accessed outside of <Suspense>`). Always keep the default-exported page synchronous, wrap an inner `async` Server Component inside `<Suspense fallback={...}>`, and `await params` inside that inner component (or reuse `TopicSectionPage` for interview-prep section routes).

---

## 4. Workflow & Verification

- **Minimal, scoped changes:** Only modify files directly related to the task. Preserve existing unrelated comments, formatting, and behavior.
- **Verify after edits:** Run checks before finishing any code change:
  - `pnpm lint` — ensure zero ESLint errors or warnings.
  - `pnpm build` — confirm TypeScript compilation and Next.js production build succeed.
- **No dead code:** Remove unused imports, variables, or temporary debug logs before completing work.
