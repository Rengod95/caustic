# Caustic

Caustic is a React component library for product UI, built on Tailwind CSS 4 and a small set of design tokens. It ships 100+ components in two forms: an npm package you import, and a registry whose sources `npx @caustic-ui/cli add` copies into your app so you can edit them. A catalog and a command line help people and coding agents find the right component and check the result.

Documentation: https://rengod95.github.io/caustic/ (it also serves `llms.txt`, one markdown file per component and the registry).

## Requirements

React 19 and Tailwind CSS 4 (Vite plugin, PostCSS plugin or CLI). Node 20 or later for the command line.

## Install from npm

```bash
npm install @caustic-ui/react
```

Add the stylesheet once, in the CSS file Tailwind compiles. It imports Tailwind, the design tokens and a `@source` line that reads the built components, so Tailwind emits the classes they use. It replaces your own `@import "tailwindcss";`, so remove that line; importing Tailwind twice duplicates its layers:

```css
/* src/index.css */
@import "@caustic-ui/react/styles.css";
```

The font stacks name Geist and Geist Mono first and fall back to system faces. Caustic does not ship Geist; load it from your own host or a font service if you want it. `@import "@caustic-ui/tokens/fonts.css";` self-hosts the Hangul face (SUIT), limited to Hangul and CJK punctuation so Latin text keeps Geist.

Then import components:

```tsx
import { Button } from '@caustic-ui/react';

export function Save() {
  return <Button>Save</Button>;
}
```

Icons come from `@caustic-ui/react/icons`. The status orbs (`DotOrb`, `ProgressOrb`) come from `@caustic-ui/react/orbs`.

## Install with the registry

The registry copies a component and everything it uses into your app. You own the files from then on.

```bash
npx @caustic-ui/cli init                 # writes caustic.json: folder, import alias, CSS entry
npx @caustic-ui/cli add button composer  # copies the components, their dependencies and the stylesheet
```

`add` prints the npm packages the copied files import (pass `--install` to run your package manager) and creates or tells you to edit your CSS entry so it imports the copied `styles.css`. Then import from the folder:

```tsx
import { Button } from '@/caustic/components/button';
```

`caustic.json` records what was copied, with a hash per file:

```bash
npx @caustic-ui/cli diff [id]     # how your copy differs from the registry
npx @caustic-ui/cli update [id]   # take the registry version; files you edited are kept unless you pass --force
```

The registry location comes from `caustic.json` (`registry`), the `--registry` flag or `CAUSTIC_REGISTRY`. It can be an https URL or a local folder. The default is the hosted registry, `https://rengod95.github.io/caustic/registry`. To try unreleased components, run `pnpm registry:build` in a clone of this repository and pass `--registry <clone>/apps/docs/public/registry`.

## Set up your coding agent

The command line also prepares a project for coding agents and plans screens from a requirement:

```bash
npx @caustic-ui/cli init --client claude     # or agents, cursor: writes the Caustic block into CLAUDE.md, AGENTS.md or .cursor/rules/caustic.mdc
npx @caustic-ui/cli init --client claude --dry-run   # prints the change without writing it
npx -y -p @caustic-ui/cli -p @modelcontextprotocol/sdk@1.32.2 caustic mcp                      # runs the local MCP server on stdio: list, find, info, prompt, tokens, check, plan
npx @caustic-ui/cli plan "a review screen with a transcript and a diff"   # recipe, components with roles, install commands, prompts
npx @caustic-ui/cli add recipe-agent-session # copies the recipe guide and the components it uses
```

`init --client` replaces only the text between its own markers, so you can run it again to refresh the block. `init` also installs the Caustic skill into `.claude/skills/caustic` unless you pass `--no-skill`.

## Find and check components

```bash
npx @caustic-ui/cli find "confirm a destructive action"
npx @caustic-ui/cli show dialog --depth api
npx @caustic-ui/cli check src          # token, prop and composition rules on your code and on copied files
```

## Packages

| Package | What it is |
|---|---|
| `@caustic-ui/react` | The components, icons and the stylesheet entry (ESM with types) |
| `@caustic-ui/tokens` | CSS variables, the Tailwind 4 theme, fonts and DTCG token files |
| `@caustic-ui/catalog` | The component catalog for agents: roles, intent, props, `llms.txt` |
| `@caustic-ui/cli` | The `caustic` command: find, show, check, init, add, diff, update |

The four packages share one version.

## Design

[PRINCIPLES.md](PRINCIPLES.md) says how to choose and compose components. [FOUNDATION.md](FOUNDATION.md) defines the design language: tokens, scales and the shared props. To work on Caustic itself, read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT, see [LICENSE](LICENSE). Icons use the Solar set (CC BY 4.0) and the fonts are SIL OFL; see [`packages/react/ICONS-NOTICE.md`](packages/react/ICONS-NOTICE.md) and `packages/tokens/fonts`.
