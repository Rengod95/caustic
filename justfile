# Optional thin aliases for the pnpm scripts in package.json, which are the canonical commands.
# Nothing here is required: every recipe runs `pnpm <script>`.
set shell := ["bash", "-euo", "pipefail", "-c"]

[group('setup')]
setup:
    pnpm install --frozen-lockfile

[group('quality')]
typecheck:
    pnpm typecheck

[group('quality')]
lint:
    pnpm lint

[group('quality')]
fmt-check:
    pnpm fmt:check

# typecheck, tokens, catalog and unit tests
[group('quality')]
verify: typecheck
    pnpm tokens:check
    pnpm catalog:check
    pnpm test:check

[group('build')]
codegen:
    pnpm tokens
    pnpm registry

[group('build')]
catalog:
    pnpm catalog

[group('local')]
[positional-arguments]
caustic *args:
    pnpm -s caustic "$@"

[group('local')]
docs:
    pnpm docs:dev

[group('local')]
docs-build:
    pnpm docs:build
