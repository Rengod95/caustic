# Contributing to Caustic

This guide is written for agents (and people) adding or fixing components. The design is fixed by three sources, in this order:

1. **Tokens.** `packages/tokens/src/tokens.mjs` is the only place a color, size, radius, shadow, type role or duration is defined.
2. **Specs.** `packages/spec/src/specs/<id>.spec.ts` is the approved contract for a component. Each spec is locked by hash in `locks.json`.
3. **Baselines.** `baselines/<id>/` holds the approved look of each example, recorded from the React render (`pnpm baseline:react`). The original HTML specimens (caustic-preview) were the reference until every component matched them; they are archived and no check reads them.

Implementation follows these sources; it never leads them. The gateway (`pnpm gate`) is how that is enforced.

Two documents say what the sources mean. [FOUNDATION.md](FOUNDATION.md) is the design language: the values and the shared prop vocabulary. [PRINCIPLES.md](PRINCIPLES.md) is written first for people and agents who build product UI with Caustic: how to find, choose, check and compose components (sections 1 to 6). Its section 7 holds the building rules for contributors (B1 to B22) and their checklist. Before writing a component, read section 2 (the classification and the two tiers, primitive and composite), section 4.2 (which tier carries which style axes) and section 7; run the checklist (7.5) before you hand it back. If this guide, FOUNDATION and PRINCIPLES disagree, stop and report it; do not pick one.

## Roles

| Role | Can change | Must not change |
|---|---|---|
| Spec author (main session) | specs, `locks.json` (via `pnpm spec:approve`), tokens, baselines, gateway | — |
| Implementer (subagent) | `packages/react/src/components/<id>/*` for the ids it was given | specs, `locks.json`, `gated.json`, tokens, `baselines/`, `packages/gateway/`, other components, generated registries |

If an implementer believes a spec, token or baseline is wrong, it stops and reports the conflict with evidence (spec rule, measured value, specimen). It does not work around the gate.

## Files per component

```
packages/react/src/components/<id>/
  <id>.tsx            component(s); 'use client' first line
  <id>.variants.ts    cva definitions (when the spec has variants or sizes)
  <id>.fixture.tsx    default-exported defineFixture({ id, render, examples, frame? })
  index.ts            public exports: component(s), Props types, *Variants if useful
```

The registries are generated; do not edit them. Run `pnpm registry` after adding a component directory or spec. This regenerates:

- `packages/react/src/index.ts`
- `packages/react/src/fixtures.ts`
- `packages/spec/src/specs/index.ts`

`<id>` is kebab-case. The component name is the PascalCase spec `name`, which must be exported from `index.ts`.

## Writing the component

- **React 19.** `ref` is a regular prop; no `forwardRef`. Extend `ComponentProps<'el'>` (omit conflicting keys) and spread `...props` last onto the root.
- **Slots.** Every spec slot is rendered with `data-slot`. The root carries `data-slot="<id>"`, and other slots carry `data-slot="<id>-<slot>"`. Expose variant state as `data-*` attributes where the spec names them, for example `data-tone` or `data-state`.
- **Props.** Keep only the axes the component's tier carries (PRINCIPLES section 4.2). In short:
  - A primitive with a face (button, input, select, badge, chip and the like) supports the whole shared `variant` set: `solid`, `subtle`, `soft`, `outline`, `ghost`. Leave a value out only when it cannot be drawn differently on that component, and say why in the spec.
  - A composite (card, composer, date picker, property editors and the like) has one default design and no `variant` axis. Do not fold several designs into one component.
  - `tone` only on the status components alert, toast, badge, progress, empty-state, loading-indicator, agent-request, avatar, and kbd, and on the controls button, icon-button, chip, checkbox, switch, slider, and radio-group. A status that belongs to one row is a prop of that row, not a tone on the container.
  - `shadow` only on floating components (dialog, popover, menu, toast, floating-bar, date-picker, sheet, tooltip, canvas-comment, and the popups of select, combobox and color-picker) and on card and surface components (side-panel, card, well-card, choice-tiles, theme-gallery, property-stack, stack-row, calendar, agent-request, and accordion). Controls, editors, and canvas markers have no shadow prop.
  - `radius` takes the radius token names only: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `full`. Do not add the 1.0 names (`2xs`, `2xl`, `3xl`, `4xl`) to new code. `full` is for single-piece components.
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
- **Materials:** FOUNDATION says surfaces are opaque and depth is one mark: `shadow-edge` for a surface that sits, one height shadow for a surface that floats. Do not add new uses of `glass`, `glass-thin`, `glass-thick`, `frost`, `agent-rim`, `agent-glow` or `spectrum-*`. `focus-ring` and `focus-field` stay. The policies below still constrain whatever uses remain.
- **Behavior:**
  - Use `useControllableState` for value, open and checked props: `value` / `defaultValue` / `onValueChange`, and the same pattern for `open` and `checked`.
  - Radix is allowed only for what the spec lists in `composition.radix`.
  - Icons come from the caustic icon adapter, `import { Check } from '../../icons/index.ts'` (public path `@caustic/react/icons`). Solar is the only set and is reached only through the adapter; never import `@solar-icons/react` or `lucide-react` in a component. Names follow lucide; a name Solar lacks is drawn in `icons/gaps.tsx`. Solar is CC BY 4.0, see `packages/react/ICONS-NOTICE.md`.
  - The only runtime dependencies are `@radix-ui/react-*`, `class-variance-authority`, `tailwind-merge` and `@solar-icons/react` (the adapter's source). `lucide-react` stays only for the docs app.
- **Imports:** a component may import from `lib/`, `hooks/`, its own directory, and the directories of components listed in `composition.uses`. Nothing else.
- **SSR:** do not touch `window` or `document` during render.

## Policies (checked by G5)

| | Rule |
|---|---|
| P1 | Glass only on things that float (spec `flags.floating`). Inline surfaces are opaque. |
| P2 | Spectrum light (`agent-rim`, `orb`, `shimmer`, `spectrum-*`) means the agent. Use it only where `flags.agent` allows. |
| P3 | Buttons are flat: no gradients, sheen or bevel. At most one accent fill per view. |
| P4 | Two voices: `font-ui` for interface, `font-mono` for code. The gate checks that a mono text size comes with `font-mono`; it does not yet reject `font-mono` on non-code text. PRINCIPLES B15 does, and stage 2 of PLAN-release.md adds the script. |
| P5 | Concentric corners: inner radius = outer radius − inset. |
| P6 | Every text/background pair passes the contrast gate. |
| P7 | Human and agent are distinguishable on canvas. |
| P8 | Motion has a job; looping motion only with `flags.motionLoop`. |
| P9 | A field owns its focus (`focus-field` on the field box, not a ring on the inner input). |

## Compound components

A spec describes the whole component, including its parts. Props of a part (`ListNavigationItem`, `CardTitle`) belong on that part: G2 accepts a spec prop on the root or on any export named `<Root>*`. Never declare part props on the root to satisfy the gate.

## Fixtures

`render(props)` renders one instance. The gateway renders it for every combination of variant, size and state, and for the behavior scenarios. Pass `props` through. The harness injects event handlers to record calls.

`examples[exampleId]` must reproduce the matching specimen section (`examples[].doc` in the spec) with the same content, order and layout. G4 compares it pixel by pixel against `baselines/<id>/<example>-{light,dark}.png` at the recorded width. The tolerance is 2% of pixels, and any difference in rendered size is blocking.

Use `frame` only when a case needs a container, such as a fixed-width column.

## The gate loop

```sh
pnpm gate <id>            # all gates for one component
pnpm gate <id> --only=G2  # one gate while iterating (the final run must be complete)
pnpm typecheck
```

On failure the gate writes `packages/gateway/reports/<id>/REWRITE_REQUEST.md`. That file lists every blocking finding: where it is, what was expected, what was measured, and a suggested fix. G4 failures also produce actual and diff images.

The loop:

1. Read the whole request.
2. Fix the implementation.
3. Run the gate again.

The attempt counter allows **5 attempts** per spec version (a re-approved spec starts a fresh count). After that, stop and report what remains, with the request file.

`pnpm gate:status` lists every component as gated, stale (gated against an older spec), pending or unapproved.

| Gate | Checks |
|---|---|
| G0 | Foundation: the token build and the contrast sweep are current. |
| G1 | The spec is valid and approved (its hash matches `locks.json`), and its fixture, examples and baselines exist. |
| G2 | Static analysis: classes, tokens, cva against the spec's variants and sizes, props against the spec's props, `data-slot`, imports. |
| G3 | Rendered in Chromium: anatomy, computed-style token probes per slot and state (including forced `:hover` and `:focus-visible`), axe, and behavior scenarios. |
| G4 | Visual parity with the specimen in light and dark. |
| G5 | Policies P1–P9. |
| G6 | Packaging: dependencies, public export, fixture registration, server render. |

A full pass records the component in `packages/spec/gated.json`. Never edit that file by hand.

## Spec authoring (main session only)

1. Draft `<id>.spec.ts` from the design, using `defineSpec`. Scenario steps act on the first matching slot unless `nth` picks another (0-based; -1 is the last). Asymmetric insets use padStart / padEnd / padTop / padBottom (padX / padY assert both sides). State names are free kebab-case; a state whose pseudo-classes belong on a part needs `target`, and a rule on a slot that only some variants render needs `when` (G1 rejects a focus ring measured away from the focused slot). Cover slots, variants and sizes with defaults, states, props, events, style rules (`slot` / `when` / `expect` in token names), behavior scenarios, a11y, policies, flags, composition, examples and usage.
2. Point new examples at the pseudo page `react` (`doc: 'react'`) and, once the owner approves the look, record them with `pnpm baseline:react <id>`.
3. Review, then run `pnpm spec:approve <id>`. Any later edit to the spec invalidates its lock until it is re-approved.
4. Run `pnpm registry`, then hand the id to an implementer.

## Baselines, full runs and docs

Baselines are now recorded from the React render (`source: "react"` in each `baselines/<id>/<example>.json`); the HTML specimens were the reference until every component matched them. To change a component's look on purpose: change the spec, get it approved, then re-record with `pnpm baseline:react <id>` (main session only).

`pnpm gate:all` runs the whole gate in parallel shards (all 105 components; heavy, so day to day gate the ids you changed with `pnpm gate <id…>`). `pnpm docs:dev` serves the docs app (apps/docs, port 5180); `pnpm docs:build` builds it.

After changing the gateway, run `pnpm gate:selftest`. It applies known-bad mutations to Button and fails if any one slips through.

## Catalog entries

Agents that build with Caustic route through the catalog (`@caustic/catalog`), not through the specs. When you add a
component or change what it is for, update `packages/catalog/src/entries/<id>.ts` and run `pnpm catalog`
(`pnpm catalog:check` fails when `dist/` is stale or an entry is missing or invalid). The plan is
[PLAN-agent-catalog.md](PLAN-agent-catalog.md).

- **Write** only what the code cannot say: `intent` (one consumer sentence), `roles` (1–2 from `roles.ts`),
  `alsoFits`, `placement`, `keywords`, `pairs`, `consider` (`{ id, when }`), at most three `guidance` notes, and an
  optional `detail`.
- **Do not write** anything derivable (props, variants, parts, events, keyboard, a11y, examples): the generator reads
  it from the spec and the source.
- **Wording:** fit, not prohibition. `consider` says "also consider X when …", never "do not use". No internal
  history, owner decisions, rounds or gate names; nothing is copied from spec `usage`.
- Screen recipes live in `packages/catalog/src/recipes/<id>.ts` (`defineRecipe`); every suggested id must exist.
- A new `caustic check` rule needs a section in `skills/caustic/reference/check.md` with its `<!-- rule:<id> -->`
  marker.

### Which docs are for whom

| Layer | Readers | Files |
|---|---|---|
| Agent-facing (shipped) | consumer agents and people | `skills/caustic/` (SKILL.md and `reference/`), the `caustic` CLI output, `packages/catalog/dist/` (catalog.json, llms.txt), `packages/react/AGENTS.md`, the docs site "For agents" page |
| Authoring source | contributors | `packages/catalog/src/` (schema, roles, entries, recipes), `packages/spec/src/specs/` |
| Repo guides | people and agents working with this repo at hand | `PRINCIPLES.md` (sections 1 to 6 are usage rules, section 7 is for contributors), `FOUNDATION.md` |
| Internal | contributors | this guide, PLAN*, PROPOSAL*, spec `usage` notes, the gateway and its reports |

Agent-facing docs are written for an agent that has never seen this repo: no internal paths it cannot reach, no
history, no gates. Internal docs may reference anything.

## Review checklist

Before you hand a component back, answer the checklist in PRINCIPLES.md section 7.5 (each question names its building rule). The checks that `grep` can answer are:

```sh
# tone prop (B11)
grep -lE "^\s*tone\??:" packages/react/src/components/*/*.tsx
# shadow prop (B14)
grep -lE "shadow\??:" packages/react/src/components/*/*.tsx
# font-mono outside code (B15)
grep -l "font-mono" packages/react/src/components/*/*.ts packages/react/src/components/*/*.tsx | grep -v fixture
# middle dot as a separator in rendered text (B19)
grep -rn "$(printf '\302\267')" packages/react/src/components --include=*.tsx | grep -v fixture | grep -vE "^\S+:[0-9]+:\s*(//|\*|/\*)"
```

Each command lists files that need a reason or a fix. A hit on a component named in the tone or shadow lists (PRINCIPLES B11 and B14), or on a code component, is fine.

## When checks run

The gate is slow (the full set takes over ten minutes), so it does not run on every change. Node and pnpm versions come from `package.json` (`engines`, `packageManager`); `just` and `mise` are optional conveniences.

- **While working:** `pnpm typecheck`, `pnpm tokens:check`, `pnpm catalog:check`, `pnpm test:check`, and `pnpm gate <id>` for the specs you changed.
- **Code quality:** `pnpm lint` (oxlint), `pnpm fmt:check` (oxfmt), `pnpm knip` (unused code), `pnpm depcruise` (package boundaries). `lint` and `depcruise` run in warn mode; `fmt:check` and `knip` still fail on existing code until the cleanup in PLAN-release.md stage 3. None of them is required yet.
- **Right before merging a PR, and only then:** `pnpm gate:all`, run by the maintainer.
- **CI** is started by hand (`workflow_dispatch`) for now: install, `typecheck`, `tokens:check`, `catalog:check`, `test:check` and `lint`.
