# @caustic-ui/cli

`@caustic-ui/cli` prevents AI UI drift and gives teams full ownership of `@caustic-ui/react` source files. It installs the offline agent skill and catalog (`init`), plans layouts before JSX is written (`plan`), serves live component context (`mcp`), copies diffable source files (`add` / `diff` / `update`), and catches design or accessibility violations offline (`check`).

## Install

```sh
npm i -D @caustic-ui/cli        # or: pnpm add -D @caustic-ui/cli
npx @caustic-ui/cli             # catalog status and the next commands
npx @caustic-ui/cli init        # write caustic.json and install the agent skill into .claude/skills/caustic
```

Requires Node 20 or newer. `check` reads the stylesheet of the installed `@caustic-ui/react` (an optional peer dependency),
or the `styles.css` that `add` copied into the app. The other commands need only the catalog.

## Commands

Every command takes `--json`, which writes structured output to stdout. Text output lists one line per component.

| Command | What it does |
|---|---|
| `npx @caustic-ui/cli` | Catalog status and the next commands to run. |
| `npx @caustic-ui/cli list [--tree] [--role r] [--category c] [--placement p]` | All components, one line each. `--tree` groups them by category, then by role. `--role` also takes a family (`--role choice`); a component that only also fits the role is marked `~`. |
| `npx @caustic-ui/cli find "<need>" [--role r] [--placement p] [--limit n]` | Ranks components for a need written in plain words, each with its roles, and lists alternatives under "also consider". Role words such as "pick one" are understood. `--role` and `--placement` raise matching components without hiding the others. |
| `npx @caustic-ui/cli show <id…> [--depth brief\|api\|full]` | Component detail. `brief` gives the intent, roles, placement, import line and parts. `api` adds props, variants, sizes, events and the label requirement. `full` adds keyboard behavior, anatomy, example code, uses and used by, pairs, alternatives and guidance. Takes ids (`segmented-control`) or export names (`SegmentedControlItem`). |
| `npx @caustic-ui/cli roles [role]` | The role taxonomy, meaning the job a component does on screen. With a role, lists its members and the components that also fit it. |
| `npx @caustic-ui/cli recipes [id]` | Screen layouts by region, with the roles and components that usually fill each region. |
| `npx @caustic-ui/cli tokens [group] [--values [--theme light\|dark]]` | Token utilities by group: color, size, spacing, radius, shadow, text, font, motion, material. `--values` lists the semantic colors with their light and dark values. Only these names compile, because the theme resets every Tailwind namespace. |
| `npx @caustic-ui/cli prompt <id\|recipe> [--no-source] [--registry dir]` | One prompt that installs and fits a component or a screen. It includes the component's source when the app, the package or a registry folder has it; `--no-source` leaves the source out. |
| `npx @caustic-ui/cli plan "<requirement>"` | A screen composition for a requirement: a recipe, its components with their roles, install commands and prompts. |
| `npx @caustic-ui/cli info` | Installed versions, catalog digest, token count and the installed skill. |
| `npx @caustic-ui/cli docs <guide\|tokens\|design\|llms\|llms-full>` | A bundled document as plain text. `llms` and `llms-full` are the agent-facing references. |
| `npx @caustic-ui/cli grammar [domain]` | Prints machine-readable Design Grammar v2 domains (`boundary`, `spatial`, `sizing`, `typography`, `geometry`, `composition`, `pagePolicies`). |
| `npx @caustic-ui/cli fonts [cdn\|local\|next\|system] [--dir path] [--force]` | Configures Geist, Geist Mono, and SUIT Variable fonts for your runtime (auto-detects Electron `local`, Next.js `next`, or web `cdn`). `local` downloads `SUIT-Variable.woff2` (v2.0.5, SHA-256 verified) and `OFL.txt` and generates a local `fonts.css`. |
| `npx @caustic-ui/cli check <files…> [--rules a,b] [--github] [--advisory] [--list-rules]` | Checks code against the tokens and the component API. `--rules` runs only the named rules, `--github` prints GitHub annotations, `--advisory` also shows advisory findings, and `--list-rules` lists every rule. Rules and files listed as `ignoreRules` and `ignoreFiles` in `.caustic/config.json` are skipped. |
| `npx @caustic-ui/cli init [--dir path] [--force] [--no-skill] [--target dir] [--alias a] [--css file] [--registry url] [--fonts cdn\|local\|next\|system]` | Writes `caustic.json`, which records the component folder, import alias, stylesheet entry and registry, and installs the agent skill into `.claude/skills/caustic`. `--dir` changes the skill folder, `--no-skill` skips the skill, `--force` rewrites an existing `caustic.json`, and `--fonts` configures or recommends runtime font setup. |
| `npx @caustic-ui/cli init --client claude\|agents\|cursor [--dry-run]` | Writes or refreshes the Caustic block in `CLAUDE.md`, `AGENTS.md` or `.cursor/rules/caustic.mdc`. For `claude` and `cursor`, also adds the `caustic` MCP server to `.mcp.json` or `.cursor/mcp.json`. Only the text between the Caustic markers is replaced, and other entries stay. `--dry-run` prints the diff instead of writing. |
| `npx @caustic-ui/cli login <key> [--registry url]` | Saves your Caustic Pro license key (`~/.caustic/auth.json`) for authenticated `pro/<id>` installs. |
| `npx @caustic-ui/cli logout` | Removes saved Caustic Pro credentials. |
| `npx @caustic-ui/cli add <id…> [--force] [--install] [--registry location]` | Copies components, with the components and styles they use, from the registry into the app. Prefix `pro/<id>` to install from your authenticated Pro registry, or `recipe-<id>` for recipes. A file that differs from the registry is not overwritten unless `--force` is given. `--install` runs the package install command. `--registry` reads from another registry location, in place of `CAUSTIC_REGISTRY` and the one in `caustic.json`. |
| `npx @caustic-ui/cli diff [id…]` | Shows how the app's copies differ from the registry. Prints `the app matches the registry` when nothing differs. |
| `npx @caustic-ui/cli update [id…] [--force] [--dry-run] [--install]` | Brings copies up to date. Files you edited are kept. A file that both you and the registry changed is refused unless `--force` is given. `--dry-run` previews the changes. |
| `npx -y -p @caustic-ui/cli -p @modelcontextprotocol/sdk@1.32.2 caustic mcp` | Runs the local MCP server on stdio. See [For agents](#for-agents). |

## Exit codes

- `0`: the command succeeded.
- `1`: bad usage or an unknown id. The closest ids are printed; fix the call or the code.
  - `check` exits `1` when it finds errors.
  - `add` exits `1` when it keeps an existing file that differs from the registry, and `update` exits `1` when it
    refuses a conflicting file.
- `2`: the catalog or an input could not be read. This is an environment problem, not a code problem.

## Example

```text
$ npx @caustic-ui/cli find "a settings form with on/off options" --limit 3
find "a settings form with on/off options", roles: choice.toggle
 1. settings-list  SettingsList, layout.form, layout.container (+property.panel, collection.list)
      A settings section: a title over a surface of rows, each pairing a label with its control.
 2. switch         Switch, choice.toggle (+property.editor)
      Turn a setting on or off with an effect that applies at once, with no save step.
 3. checkbox       Checkbox, choice.multi, choice.toggle (+collection.list, property.editor)
      Mark options on or off in a form that is saved, with a mixed state for a partly checked set.
also consider:
  - list-row-button: the rows open a view or select an item rather than set a value (from settings-list)
  - field: one form field with its own label, help text and error, such as in a dialog (from settings-list)
  - accordion: the sections should collapse to save room on a long page (from settings-list)
  - icon-button: the toggle lives in a toolbar or row as an icon (from switch)
  - choice-group: each option needs a description, a price or a larger target (from checkbox)

$ npx @caustic-ui/cli show switch --depth api
Switch (switch), form
Turn a setting on or off with an effect that applies at once, with no save step.
roles: choice.toggle, also fits: property.editor
placement: form, inspector, card, overlay, end
import { Switch } from '@caustic-ui/react';
variants (* = default):
  tone: neutral* | success | warning | danger | info
  variant: solid* | subtle | outline
  size: xs | sm | md* | lg
props:
  checked?: boolean
  defaultChecked?: boolean = false
  disabled?: boolean
events:
  onCheckedChange(boolean): the user toggles it
a11y: needs an accessible name (aria-label, aria-labelledby or label)

$ npx @caustic-ui/cli plan "a review screen with a transcript and a diff"
plan for "a review screen with a transcript and a diff"
recipe: Agent session (agent-session): A coding or design session with an agent: past sessions, the live transcript and a review pane for what changed.
also related: canvas-review, theme-editor

start: Sessions grouped by day, with run status, plus the checkpoints of the session.
  roles: navigation.local, display.change, action.icon
  - side-panel (layout.container): The frame of a side region: a header, a scrolling body and a footer, with resize and collapse.
  - nav-list (navigation.local): A sidebar column of nav items, canvas pages or agent sessions, with groups, counts and nesting.
...

$ npx @caustic-ui/cli info
...
catalog: 0.1.0, 105 components, 46 roles, 7 recipes
  built from @caustic-ui/react 0.1.0, @caustic-ui/tokens 0.1.0
  digest sha256:d340fc78bb3b
...
tokens: Caustic 0.1.0, 100 semantic tokens, package 0.1.0
```

The rest of the `plan` output lists the other regions of the recipe, the install commands for its components and the
prompts to run next. `npx @caustic-ui/cli add recipe-agent-session` copies the recipe and every component it names.

## For agents

Run the local MCP server with this command. It offers the lookups of the commands (`list`, `find`, `info`, `prompt`,
`tokens`, `check` and `plan`) over stdio:

```sh
npx -y -p @caustic-ui/cli -p @modelcontextprotocol/sdk@1.32.2 caustic mcp
```

`npx @caustic-ui/cli docs llms` prints an index of every component, one line each, grouped by role, that fits in a prompt.
`npx @caustic-ui/cli init --client <client>` writes the Caustic block and the MCP entry for an agent client (see the table
above). The installed skill covers the sequence: route a need with `find`, read the details with `show --depth api`,
write the code with the token utilities from `tokens`, then run `check`.

## Environment variables

- `CAUSTIC_CATALOG`: path to another `catalog.json` build. The default is the catalog that `@caustic-ui/catalog` ships.
- `CAUSTIC_REGISTRY`: registry location for `add`, `diff` and `update`, in place of the one in `caustic.json`. `prompt`
  reads component source from it too.
