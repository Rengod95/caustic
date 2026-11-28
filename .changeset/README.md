# Changesets

Describe a user-visible change with `pnpm changeset` (pick the packages and the bump, write one or two sentences).
`@caustic/react`, `@caustic/tokens`, `@caustic/catalog` and `@caustic/cli` are versioned together, so any one of them
bumps all four. `pnpm version-packages` applies the changesets and writes the CHANGELOG files; then run `pnpm registry:build`
and commit (the registry items carry the version). `pnpm release` publishes (see CONTRIBUTING.md, "Releasing").
