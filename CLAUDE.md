# Claude Code Project Rules

Follow all project rules and conventions in @AGENTS.md.

## Skills

Project skills are shared in `.claude/skills/` (symlinked to `.agents/skills/`):
- `design-system-tokens`: Semantic CSS/Tailwind tokens from `src/app/globals.css`.
- `shadcn-primitive-discipline`: Keep visual variants in `src/components/ui/*` via `cva`, never override visuals with `cn()` at call sites.
- `anti-slop-ui-review`: Pre-delivery UI/UX hierarchy, restraint, and responsive quality check.
- `ui-refactor-audit`: Scan-and-migrate workflow to remove call-site overrides and hardcoded colors.
