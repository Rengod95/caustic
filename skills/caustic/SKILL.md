---
name: caustic
version: 1.2.0
description: "Use when building or editing UI with the Caustic design system (@caustic-ui/react): app screens, agent sessions, design editors, dashboards, settings, forms, or design mockups. Finds the right Caustic components for each region with the `caustic` CLI, expands their API only as needed, styles with Caustic tokens, and checks the result with `npx @caustic-ui/cli check`. Not for UI that does not use Caustic."
---

Caustic is a React component library and token set for agent-first design tools: calm neutral chrome, ink first
and solid floating layers. This skill gets you from a brief to a
screen built from the right Caustic components, without reading the whole library.

You never need the Caustic source. Everything you need comes from the `caustic` CLI (package `@caustic-ui/cli`; run it as
`npx @caustic-ui/cli` when it is not on PATH) and the references next to this file.

## When to use it

- The project depends on `@caustic-ui/react`, or the user asks for a Caustic screen, component or mockup.
- You are about to write JSX that imports from `@caustic-ui/react`, or to review code that does.
- You need to know which Caustic component fits a need ("a mode switch in a toolbar", "an approval from the agent").

## Setup

Before you write any code, run `npx @caustic-ui/cli info` (add `--json` to parse it). It lists the installed Caustic packages and
their versions, the catalog version and digest, the tokens version and whether this skill is up to date. Use it to
learn what is installed instead of guessing, and stop to tell the user when `@caustic-ui/react` or `@caustic-ui/tokens` is
missing. Then run `caustic` once for the component count, the roles and the next commands. Neither changes anything.
If a command exits with 2, the catalog could not be read: report that, do not guess the API.

The catalog is also written as plain markdown: `llms.txt` (index), `components/<id>.md`, `recipes/<id>.md`,
`guide.md`, `tokens.md` and `DESIGN.md` in `@caustic-ui/catalog`. Read those when you cannot run the CLI.

### Fonts

`@caustic-ui/tokens` is 100% pure MIT: it ships zero font binaries and emits zero remote `@import` calls in `caustic.css` or `styles.css` (safe for Electron CSP and offline apps). Run `npx @caustic-ui/cli fonts [cdn|local|next|system]` (or pass `--fonts <mode>` to `npx @caustic-ui/cli init`) to set up **Geist**, **Geist Mono**, and **SUIT Variable** (Hangul):

- `cdn`: Google Fonts + jsDelivr `<link>` tags for standard web apps.
- `next`: `next/font/google` (`Geist`, `Geist_Mono`) + `--cs-font-*` CSS wiring + SUIT Variable.
- `local`: downloads `SUIT-Variable.woff2` (v2.0.5, SHA-256 verified) + `OFL.txt` locally, writes `fonts.css`, and guides local `geist` / `@fontsource-variable/geist` install for Electron/offline apps.
- `system`: zero external requests, using OS native fallbacks (`Apple SD Gothic Neo`, `Malgun Gothic`, `system-ui`).

Read a reference only when the step below sends you to it.

## Workflow

1. **Shape.** Decide what the screen is for and split it into regions (titlebar, start panel, stage, end panel,
   overlay, page sections). If the brief is close to a known screen, start from a recipe: `npx @caustic-ui/cli recipes`, then
   `npx @caustic-ui/cli recipes <id>`. Otherwise write the regions yourself, one line each: placement, purpose, roles.
   → [reference/recipes.md](reference/recipes.md)
2. **Route.** For each region, find what fits: `npx @caustic-ui/cli find "<need>"` ranks components for a need in plain words;
   `npx @caustic-ui/cli list --tree` shows the whole set by category and role, one line each, so nothing stays invisible.
   Narrow with `--role`, `--category`, `--placement`. → [reference/routing.md](reference/routing.md)
3. **Expand.** `npx @caustic-ui/cli show <id…> --depth api` for the components you picked: props, variants, parts, events, a11y.
   Use `--depth full` (examples with code, longer notes) only for the ones you will actually build with.
   → [reference/composition.md](reference/composition.md)
4. **Build.** Compose parts inside their parents, pass labels, style with token utilities only.
   → [reference/tokens.md](reference/tokens.md)
5. **Check.** `npx @caustic-ui/cli check <files…>`. Fix every error; read each warning and fix it or say why it stays. Each
   finding names its rule and a fix. → [reference/check.md](reference/check.md)
6. **Critique.** One short pass against the Caustic principles: hierarchy, density, ink first, depth, agent screens,
   focus. Fix what it finds, then run `npx @caustic-ui/cli check` again. → [reference/critique.md](reference/critique.md)

Keep the loop small: route and expand only what the current region needs, and check before you critique.

## Commands

| Command | What it gives | Read |
|---|---|---|
| `npx @caustic-ui/cli info [--json]` | Installed packages and versions, catalog digest, tokens version, skill version. Run it first | this file |
| `caustic` | Status: catalog version, component count, roles, next steps | this file |
| `npx @caustic-ui/cli list [--tree] [--role r] [--category c] [--placement p]` | Every component, one line each (id, roles, intent) | [routing](reference/routing.md) |
| `npx @caustic-ui/cli find "<need>"` | Ranked fits for a need, plus "also consider" siblings | [routing](reference/routing.md) |
| `npx @caustic-ui/cli show <id…> [--depth brief\|api\|full]` | Progressive detail: intent → API and parts → examples with code | [composition](reference/composition.md) |
| `npx @caustic-ui/cli roles [role]` | The role taxonomy, or the components that serve one role | [routing](reference/routing.md) |
| `npx @caustic-ui/cli recipes [id]` | Screen recipes: regions, roles and suggested components | [recipes](reference/recipes.md) |
| `npx @caustic-ui/cli tokens [group]` | The token utilities you may use, by group | [tokens](reference/tokens.md) |
| `npx @caustic-ui/cli tokens --values [group]` | Semantic colors with light and dark values and where to use each | [tokens](reference/tokens.md) |
| `npx @caustic-ui/cli fonts [cdn\|local\|next\|system] [--dir path]` | Configure Geist, Geist Mono, and SUIT Variable (auto-detects Electron, Next.js, or web) | [tokens](reference/tokens.md) |
| `npx @caustic-ui/cli prompt <id\|recipe>` | A ready prompt: install paths, fit rules, what not to change, checks and the source | this file |
| `npx @caustic-ui/cli plan "<requirement>" [--json]` | A screen composition: matched recipe, regions with components and roles, install commands, prompts to run | this file |
| `npx @caustic-ui/cli mcp` | The same lookups as a local MCP server on stdio (list, find, info, prompt, tokens, check, plan). Run it as `npx -y -p @caustic-ui/cli -p @modelcontextprotocol/sdk@1.32.2 npx @caustic-ui/cli mcp`; the MCP SDK is an optional peer | this file |
| `npx @caustic-ui/cli add <id…> \| recipe-<id>`, `npx @caustic-ui/cli diff`, `npx @caustic-ui/cli update` | Copy components (or a whole screen recipe) from the registry into the app, compare your copies, bring them up to date. Needs `caustic.json` from `npx @caustic-ui/cli init` | this file |
| `npx @caustic-ui/cli init --client claude\|agents\|cursor [--dry-run]` | Writes a marked Caustic block into CLAUDE.md, AGENTS.md or `.cursor/rules/caustic.mdc`, and the `npx @caustic-ui/cli mcp` server into `.mcp.json` (claude) or `.cursor/mcp.json` (cursor); other servers are kept | this file |
| `npx @caustic-ui/cli check <files…> [--json] [--rules a,b]` | Static check of your code against tokens and component APIs | [check](reference/check.md) |

Every command takes `--json` when you want to parse the output. The catalog is also shipped as plain text in
`@caustic-ui/catalog/llms.txt` and as data in `@caustic-ui/catalog/catalog.json`.

## Routing rules

Roles describe fit, not permission.

- **Roles guide.** A role is the job a component does on a screen (`choice.single`, `agent.request`,
  `property.editor`). Route a need to a role first, then pick among that role's components.
- **`consider` is a suggestion.** "Also consider Tabs when the choice swaps a whole panel" means look at Tabs too, not
  that the first component is wrong. Read the `when` and decide.
- **`alsoFits` is real.** A component may serve a role beyond its primary one; a segmented control can be local
  navigation. Applied design may stretch a component into an `alsoFits` role, or past it, when the brief asks for it.
  When you do, say why in one line (in your reply or a code comment).
- **Use the whole tree.** Before you hand-build something, check `npx @caustic-ui/cli list --tree` for a component that already
  does it. Before you settle on the obvious component, check the role's other members. Do not force a component into
  a place just to use more of the library.
- **Composition first.** If a component lists parts, use them; if it is built from other Caustic components, do not
  rebuild those by hand.

## Defaults, not bans

Some layouts are where every generator lands. They are defaults to question, not errors:

- A page made only of `Card` and `Button`. Ask which regions want a `Table`, a `List`, a `SectionHeader` with plain
  content, a `SidePanel`, or no container at all.
- A grid of same-size cards with an icon, a heading and a line of text as the page structure.
- A big number with a small label as the hero of every section (a big number belongs where it really matters).
- A modal for a task that needs neither interruption nor protected focus; prefer inline or a side panel.
- A solid fill on several buttons in one region.

If the brief asks for one of these, build it and keep it. If it does not, pick deliberately.

## Output

When you finish, say which recipe or regions you used, any component you stretched past its role and why, and the
last `npx @caustic-ui/cli check` summary.
