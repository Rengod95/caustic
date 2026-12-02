# Caustic: instructions for agents working in this repository

Read `.github/CONTRIBUTING.md` first. It defines the roles, the component rules and the review checks.

## Commands

Node and pnpm versions come from `package.json` (`engines`, `packageManager`). The commands below are the canonical public ones; `just` aliases and `mise` are optional.

- `pnpm install --frozen-lockfile`: install.
- `pnpm typecheck`: TypeScript check.
- `pnpm tokens` / `pnpm tokens:check`: build the design tokens, or check the contrast rules and that the committed `packages/tokens/dist` matches a fresh build (run `pnpm tokens` after a token or version change).
- `pnpm registry`, `pnpm catalog` / `pnpm catalog:check`: regenerate or verify the component registry and the agent catalog.
- `pnpm check`: the full check, in order: G0 (foundation), G2 (static rules, `pnpm check:static [id…]`) and the unit tests. `pnpm check:selftest` tests the rules themselves.
- `pnpm test`: the unit tests (axe in both themes, behaviour scenarios, reduced motion, dialog portal). Slow; run it once at the end. `pnpm test:check` tests only the CLI's `caustic check`.
- `pnpm lint`, `pnpm fmt:check`, `pnpm knip`, `pnpm depcruise`: code quality (`lint` and `depcruise` are in warn mode; `fmt:check` and `knip` still fail on existing code, so none of them is required yet).
- `pnpm docs:dev` / `pnpm docs:build`: documentation site.

## Rules

- Run only the commands a change needs, once, at the end. Do not poll or loop on slow commands.
- Do not format the whole repository (`pnpm fmt`) inside a feature change; it creates conflicts for other contributors.
- Do not disable or bypass checks (`--no-verify`, lint disables, skipped tests).
- TypeScript: no `as` (except `as const`), no `!`, no `any`, no `@ts-ignore`.
- Keep this repository free of personal tooling: no machine-specific paths, no private scripts, no personal workflow commands.
