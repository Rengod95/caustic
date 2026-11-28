# Caustic: instructions for agents working in this repository

Read `CONTRIBUTING.md` first. It defines the roles, the component rules and the review checks.

## Commands

Node and pnpm versions come from `package.json` (`engines`, `packageManager`). The commands below are the canonical public ones; `just` aliases and `mise` are optional.

- `pnpm install --frozen-lockfile`: install.
- `pnpm typecheck`: TypeScript check.
- `pnpm tokens` / `pnpm tokens:check`: build or verify the design tokens.
- `pnpm registry`, `pnpm catalog` / `pnpm catalog:check`: regenerate or verify the component registry and the agent catalog.
- `pnpm test:check`: unit tests.
- `pnpm lint`, `pnpm fmt:check`, `pnpm knip`, `pnpm depcruise`: code quality (`lint` and `depcruise` are in warn mode; `fmt:check` and `knip` still fail on existing code; none is required until the stage 3 cleanup).
- `pnpm docs:dev` / `pnpm docs:build`: documentation site.

## Rules

- Run only the commands a change needs, once, at the end. Do not poll or loop on slow commands.
- Do not format the whole repository (`pnpm fmt`) inside a feature change; it creates conflicts for other contributors.
- Do not disable or bypass checks (`--no-verify`, lint disables, skipped tests).
- TypeScript: no `as` (except `as const`), no `!`, no `any`, no `@ts-ignore`.
- Keep this repository free of personal tooling: no machine-specific paths, no private scripts, no personal workflow commands.
