# Contributing to Caustic

This guide is written for agents (and people) adding or fixing components. The design is fixed by two sources, in this order:

1. **Tokens.** `packages/tokens/src/tokens.mjs` is the only place a color, size, radius, shadow, type role or duration is defined.
2. **The code.** There is no separate component contract. A component's props, variants, sizes, slots and examples are read from its source (`<id>.tsx`, `<id>.variants.ts`, `<id>.fixture.tsx`) by the catalog build. Text the code cannot say (intent, guidance, keyboard and accessibility notes) lives in `packages/catalog/src/entries/<id>.ts`.

Implementation follows the tokens; it never leads them. `pnpm check` is how that is enforced.

Two documents say what the sources mean. [FOUNDATION.md](../docs/FOUNDATION.md) is the design language: the values and the shared prop vocabulary. [PRINCIPLES.md](../docs/PRINCIPLES.md) is written first for people and agents who build product UI with Caustic: how to find, choose, check and compose components (sections 1 to 6). Its section 7 holds the building rules for contributors (B1 to B27) and their checklist. Before writing a component, read section 2 (the classification and the two tiers, primitive and composite), section 4.2 (which tier carries which style axes) and section 7; run the checklist (7.5) before you hand it back. If this guide, FOUNDATION and PRINCIPLES disagree, stop and report it; do not pick one.

## Roles

| Role | Can change | Must not change |
|---|---|---|
| Maintainer (main session) | tokens, `packages/gateway/`, catalog schema and roles, the allowlists in `packages/gateway/src/principles.json` | |
| Implementer (subagent) | `packages/react/src/components/<id>/*` and `packages/catalog/src/entries/<id>.ts` for the ids it was given | tokens, `packages/gateway/`, other components, generated registries |

If an implementer believes a token or an allowlist is wrong, it stops and reports the conflict with evidence. It does not work around a check.

## Files per component

```
packages/react/src/components/<id>/
  <id>.tsx            component(s); 'use client' first line
  <id>.variants.ts    cva definitions (when the component has variants or sizes)
  <id>.fixture.tsx    default-exported defineFixture({ id, render, examples, frame? })
  index.ts            public exports: component(s), Props types, *Variants if useful
```

The registries are generated; do not edit them. Run `pnpm registry` after adding or removing a component directory. This regenerates:

- `packages/react/src/index.ts`
- `packages/react/src/fixtures.ts`

`<id>` is kebab-case. The component name is the PascalCase of the id, and `index.ts` must export it.

## Writing the component

- **React 19.** `ref` is a regular prop; no `forwardRef`. Extend `ComponentProps<'el'>` (omit conflicting keys) and spread `...props` last onto the root.
- **Slots.** Every part that the catalog should list carries a `data-slot`. The root carries `data-slot="<id>"`, and other slots carry `data-slot="<id>-<slot>"`. Expose variant state as `data-*` attributes where they help styling or tests, for example `data-tone` or `data-state`.
- **Props.** Keep only the axes the component's tier carries (PRINCIPLES section 4.2). In short:
  - A primitive with a face (button, input, select, badge, chip and the like) supports the whole shared `variant` set: `solid`, `subtle`, `soft`, `outline`, `ghost`. Leave a value out only when it cannot be drawn differently on that component, and say why in a comment next to the cva axis.
  - A composite (card, composer, date picker, property editors and the like) has one default design and no `variant` axis. Do not fold several designs into one component.
  - `tone` only on the status components alert, toast, badge, progress, empty-state, loading-indicator, agent-request, avatar, and kbd, and on the controls button, icon-button, chip, checkbox, switch, slider, and radio-group. A status that belongs to one row is a prop of that row, not a tone on the container.
  - `shadow` only on floating components (dialog, popover, menu, toast, floating-bar, date-picker, sheet, tooltip, canvas-comment, and the popups of select, combobox and color-picker) and on card and surface components (side-panel, card, well-card, choice-tiles, theme-gallery, property-stack, stack-row, calendar, agent-request, and accordion). Controls, editors, and canvas markers have no shadow prop.
  - `radius` takes the radius token names only: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `full`. Do not use `2xs`, `2xl`, `3xl` or `4xl`. `full` is for single-piece components.
  - `variant` changes the look only. Placement, padding and elevation are separate props.
  - Lists, timelines and steppers take a `gap` prop.
- **Styling:**
  - Use Tailwind classes in cva only, and merge them with `cn()` from `lib/cn.ts`.
  - Write class strings as static literals. G2 rejects template-built class names.
  - Use token utilities only, for example `bg-surface`, `h-control-lg`, `rounded-md`, `text-body`, `shadow-md`, `duration-quick`. The names come from `packages/tokens/src/tokens.mjs`.
  - The theme resets every Tailwind namespace, so `bg-red-500` or `p-7` does not compile. G2 flags them.
  - Arbitrary values may reference `var(--cs-*)`. The only literal lengths allowed are the hairlines 0.5px, 1px, 1.5px and 2px. Never use a literal color, `!important`, inline styles or CSS files.
  - Box dimensions (padding, margin, gap, width, height, min/max) must be a scale step or a named size token. A `calc(var(--spacing)*N)` box dimension is rejected; positions (top/left/translate) may derive from it. If no token fits, report a token request instead of working around it.
  - Inline `style` may only set CSS custom properties (runtime data such as a swatch color or a drag offset), read back by a utility like `bg-(--swatch)`.
  - Theming is automatic through the semantic tokens. Never use the `dark:` variant.
  - Alpha modifiers (`/50`) are not allowed; use the alpha tokens instead.
  - Use `font-mono` only where the component shows code. Everything else inherits the parent font.
  - Never put a middle dot in rendered text as a separator. Join pieces with layout (gap) or with a slot such as `trailing`.
  - Put an icon next to text in a box as tall as the text's line height (PRINCIPLES B17 and section 5.2). Do not centre an icon on a multi-line block.
  - Motion lengths and curves come from the motion tokens (`duration-quick`, `duration-swift`, `duration-base`, `duration-gentle`, `duration-slow`; `ease-out`, `ease-in-out`, and `ease-spring` with `duration-spring`). Nothing overshoots its target. The only exception is directly manipulated inputs (`slider`, `switch`), through the `ease-spring-soft` token.
- **Materials:** FOUNDATION says surfaces are opaque and depth is one mark: `shadow-edge` for a surface that sits, one height shadow for a surface that floats. Do not add new uses of `glass`, `glass-thin`, `glass-thick`, or `frost`. `focus-ring` and `focus-field` stay. The policies below still constrain whatever uses remain.
- **Behavior:**
  - Use `useControllableState` for value, open and checked props: `value` / `defaultValue` / `onValueChange`, and the same pattern for `open` and `checked`.
  - Radix primitives (`@radix-ui/react-*`), `motion/react` and `react-dom` (a peer dependency, for `flushSync`; not `react-dom/client` or `react-dom/server`) are the allowed external imports besides `react` and `class-variance-authority`.
  - Icons come from the caustic icon adapter, `import { Check } from '../../icons/index.ts'` (public path `@caustic-ui/react/icons`). The orb marks (`DotOrb`, `ProgressOrb`) are not in the adapter: a component imports them from `'../../icons/dot-orb.tsx'` (public path `@caustic-ui/react/orbs`), because they need the `thinking-orbs` package and the registry ships them as their own item, `icons-orbs`. Solar is the only set and is reached only through the adapter; never import `@solar-icons/react` or `lucide-react` in a component. Names follow lucide; a name Solar lacks is drawn in `icons/gaps.tsx`. Solar is CC BY 4.0, see `packages/react/ICONS-NOTICE.md`.
  - The only runtime dependencies are `@caustic-ui/tokens`, `@radix-ui/react-*`, `class-variance-authority`, `tailwind-merge`, `motion`, `@solar-icons/react` (the adapter's source) and `thinking-orbs` (the orb marks). `lucide-react` stays only for the docs app.
- **Imports:** a component may import from `lib/`, `hooks/`, `icons/`, `effects/`, its own directory, other component directories, Radix, `motion/react`, `react` and `class-variance-authority`. Nothing else. The catalog reads `uses` from these imports.
- **SSR:** do not touch `window` or `document` during render.

## Principles checked by `pnpm check`

Static rules (G2) read the allowlists in `packages/gateway/src/principles.json`. To add a component to an allowlist, edit that file with the maintainer's approval.

| Rule | What it checks |
|---|---|
| tone | A `tone` prop, cva axis or compound key exists only on the ids in `tone.allow`. |
| shadow-prop | A `shadow` prop or cva axis exists only on the ids in `shadow.floating` and `shadow.surface`. |
| font-mono | The `font-mono` class appears only on the ids in `fontMono.allow` (real code). |
| middle-dot | No middle dot character in any source string or JSX text. |
| P1 glass | Glass classes only on floating components (`floating`, `frost`). |
| P2 spectrum | The agent utilities (`orb`, `shimmer`, `spectrum-*`) only in components and variants listed in `agent`. |
| P3 flat | No gradients or inset highlights on controls (`gradient` lists the surface components that may). |
| P4 voices | `text-mono*` comes with `font-mono`; `text-voice*` with `font-voice`. |
| P8 motion | Infinite animations only for ids in `motionLoop` or `agent`. |
| CL1 to CL6 | The colour language: slot tokens only, disabled is colour, selection is not focus, no literal colours. |

The runtime principles are unit tests: axe accessibility, the keyboard and behaviour scenarios, and reduced motion (see Checks).

## Compound components

Props of a part (`NavListItem`, `CardTitle`) belong on that part, not on the root. The catalog lists every export's props under `exportProps` and the main export's under `props`.

## Fixtures

`render(props)` renders one instance. The docs playground and the unit tests call it, passing event handlers that record calls: pass `props` through. `examples[exampleId]` is shown on the component page and its source is copied into the catalog (at most 60 lines), so keep examples short and self-contained. Fixture text and example values stay neutral: no product names.

Use `frame` only when a case needs a container, such as a fixed-width column.

## Checks

```sh
pnpm check           # G0 foundation, G2 static source rules, then the unit tests
pnpm check:static    # G0 and G2 only (all components, or ids: pnpm check:static button chip)
pnpm check:selftest  # the rules themselves, on synthetic snippets
pnpm test            # unit tests only
pnpm lint:strict     # oxlint, any warning fails
pnpm fmt:check       # oxfmt
pnpm knip            # unused files, exports and dependencies
pnpm depcruise       # package boundaries and import cycles
```

| Check | What it does |
|---|---|
| G0 | Foundation, once per run: the token build reproduces `dist/`, contrast floors, theme coverage, token names, semantic references, the concentric studio chain, colour slot contrast. |
| G2 | Static analysis of each component folder: classes and tokens, arbitrary values, inline styles, literal colours, spacing scale, motion and z tokens, imports, root `data-slot`, the principle rules above, the colour language. |
| Unit tests | `packages/react/tests/`: `axe.test.ts` (axe over every fixture and example, light and dark), `scenarios.test.ts` (keyboard and pointer scenarios from `tests/scenarios/<id>.scenarios.ts`), `reduced-motion.test.ts`, `dialog-portal.test.ts`. They render fixtures in Chromium through a small Vite harness (`tests/harness/`). |

A failing G2 finding prints the rule, `file:line`, and a fix hint. Fix the code; do not edit a rule or an allowlist to pass. Waivers for axe colour contrast live in `packages/gateway/src/color-language.json` (`designOverContrast`), known axe failures in `packages/react/tests/axe-known.json`.

Add a scenario for new behaviour: a file `packages/react/tests/scenarios/<id>.scenarios.ts` exporting an array of `Scenario` (`tests/scenario-types.ts`). Slots are named like the catalog's slot names (`root`, `close`).

To compare the docs site with the previous release, a reference screenshot script is planned for the release step; it is a report, not a check.

`pnpm docs:dev` serves the docs app (apps/docs); `pnpm docs:build` builds it.

## Catalog entries

Agents that build with Caustic route through the catalog (`@caustic-ui/catalog`). When you add a
component or change what it is for, update `packages/catalog/src/entries/<id>.ts` and run `pnpm catalog`
(`pnpm catalog:check` fails when `dist/` is stale or an entry is missing or invalid).

- **Write** only what the code cannot say: `intent` (one consumer sentence), `roles` (1–2 from `roles.ts`),
  `alsoFits`, `placement`, `keywords`, `pairs`, `consider` (`{ id, when }`), at most three `guidance` notes, and an
  optional `detail`.
- Also write the text the code cannot say: `category`, `keyboard` and `pointer` behaviour, `a11y` (`labelRequired`,
  `notes`), and a short note per prop, event or cva axis in `props`, `events`, `variants`. A note whose prop, event or
  axis no longer exists makes `pnpm catalog:check` fail.
- A part export that has no TSDoc comment gets its one-line description from `parts: { PartName: '...' }`; the
  generator otherwise reads it from the TSDoc above the export. Prefer the TSDoc.
- `pnpm catalog:check` fails on internal wording in entries and recipes: step codes (`K2e`), decision numbers (`D8`),
  the middle dot, Korean text, product names, the word "spec" and history phrasing (`packages/catalog/src/wording.ts`).
- **Do not write** anything derivable (prop types and defaults, variant values, sizes, slots, parts, examples, `uses`):
  the generator reads it from the TypeScript types, the cva config, `data-slot` attributes and the fixture.
- **Wording:** fit, not prohibition. `consider` says "also consider X when …", never "do not use". No internal
  history, owner decisions, rounds or gate names.
- Screen recipes live in `packages/catalog/src/recipes/<id>.ts` (`defineRecipe`); every suggested id must exist.
- A new `caustic check` rule needs a section in `skills/caustic/reference/check.md` with its `<!-- rule:<id> -->`
  marker.

### Which docs are for whom

| Layer | Readers | Files |
|---|---|---|
| Agent-facing (shipped) | consumer agents and people | `skills/caustic/` (SKILL.md and `reference/`), the `caustic` CLI output, `packages/catalog/dist/` (catalog.json, llms.txt), `packages/react/AGENTS.md`, the docs site "For agents" page |
| Authoring source | contributors | `packages/catalog/src/` (schema, roles, entries, recipes) |
| Repo guides | people and agents working with this repo at hand | `PRINCIPLES.md` (sections 1 to 6 are usage rules, section 7 is for contributors), `FOUNDATION.md` |
| Internal | contributors | this guide, PLAN*, the gateway |

Agent-facing docs are written for an agent that has never seen this repo: no internal paths it cannot reach, no
history, no gates. Internal docs may reference anything.

## Review checklist

Before you hand a component back, answer the checklist in PRINCIPLES.md section 7.5 (each question names its building rule). `pnpm check:static <id>` answers the tone, shadow, font-mono and middle-dot questions (B11, B14, B15, B19).

## When checks run

Node and pnpm versions come from `package.json` (`engines`, `packageManager`); `just` and `mise` are optional conveniences.

- **While working:** `pnpm typecheck`, `pnpm tokens:check`, `pnpm catalog:check`, `pnpm check:static <id>` for the components you changed.
- **Before a PR:** `pnpm check` (G0, G2 and the unit tests; the unit tests take a few minutes because they render every fixture).
- **Code quality:** `pnpm lint:strict` (oxlint, no warnings allowed), `pnpm fmt:check` (oxfmt), `pnpm knip` (unused code), `pnpm depcruise` (package boundaries). All four must pass. Format with `pnpm fmt` or `pnpm exec oxfmt <files>`.
- **Blame:** repository-wide formatting commits are listed in `.git-blame-ignore-revs`. Run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once so `git blame` skips them locally (GitHub reads the file on its own).
- **CI** is started by hand (`workflow_dispatch`) for now: install, `typecheck`, `tokens:check`, `catalog:check`, `registry:check`, `test:check`, `test:install`, `pnpm check`, `test:install:next`, `lint:strict`, `fmt:check`, `knip` and `depcruise`.

## Registry

`pnpm registry:build` writes the registry the docs site serves at `/registry/`: `apps/docs/public/registry/index.json` and one `<id>.json` per item. The files are committed; `pnpm registry:check` fails when they are stale, so run the build after you change a component, a lib, a hook, an icon, the tokens or the package version. The builder is `packages/gateway/src/registry-build.ts`.

Items: one per component (`<id>`), one per shared file (`lib-<name>`, `hook-<name>`, `effect-<name>`), `icons`, `tokens`, `tokens-fonts` and `styles` (the stylesheet entry). Fixtures are not part of any item.

### Item format (`formatVersion: 1`)

The type and the reader are in `packages/cli/src/registry/item.ts`. An item is one JSON object:

| Field | Meaning |
|---|---|
| `formatVersion` | `1`. A reader refuses a version it does not know. |
| `id`, `kind`, `title` | `kind` is `component`, `lib`, `tokens` or `recipe`. A recipe item (`recipe-<id>`) carries one file, `recipes/<id>.md`, and lists the components of its regions in `registryDependencies`, so `caustic add recipe-<id>` installs the whole set. |
| `version` | The `@caustic-ui/react` version the item was built from. |
| `files` | `{ path, content, encoding?, sha256 }`. `path` is relative to the app's Caustic folder, and the relative imports inside the sources follow that layout. `encoding: "base64"` marks binary files (fonts). |
| `dependencies` | npm packages the files import, name to exact version. |
| `registryDependencies` | Ids of other items the files import; `caustic add` copies them too. |

`index.json` lists `{ id, kind, title, files, dependencies, registryDependencies }` for every item plus the version. Every bare import in a copied file must be a dependency of `@caustic-ui/react`, and every relative import must land in some item; the build fails otherwise. The app side (`caustic add`) drops `.ts` endings from imports and points imports that cross folders at the alias in `caustic.json`.

## Packaging and releasing

`@caustic-ui/react`, `@caustic-ui/tokens`, `@caustic-ui/catalog` and `@caustic-ui/cli` are published; `@caustic-ui/gateway` is private. In the workspace the packages export their TypeScript sources; `publishConfig.exports` swaps in the built files when you run `pnpm pack` or `pnpm publish`, so publish with pnpm, not npm. `pnpm build` builds all four (`dist/`).

Publishing with npm would ship a broken package: npm ignores `publishConfig.exports`, so `exports` would point at `src/` files that are not in the package, and `workspace:` ranges would go out unreplaced. Each public package therefore has a `prepublishOnly` script that fails unless the publishing tool is pnpm. `pnpm release` (`changeset publish`) uses pnpm in this repository and passes it.

- `pnpm test:install` installs the packed packages and the registry copies into an empty Vite + React + Tailwind 4 app (offline, from the pnpm store) and checks type-check, build, server render and the generated CSS. `pnpm test:install:next` does the same for Next.js and needs the network.
- Versions are managed with changesets and move together: `pnpm changeset`, then `pnpm version-packages`, `pnpm registry:build`, commit, and `pnpm release`.
