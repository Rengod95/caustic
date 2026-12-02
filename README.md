<p align="center">
  <a href="https://caustic-ui.github.io/caustic/">
    <img src="./docs/assets/social-preview.png" alt="Caustic — UI that stays disciplined even when AI writes the code." width="100%" />
  </a>
</p>

<div align="center">
  <p><strong>The UI system built for real SaaS — and the coding agents building it.</strong></p>
  <p>
    Beyond AI slop and generic templates. Production-grade React 19 primitives paired with an explicit design language, agent guides, and a static linter (<code>caustic check</code>) so your interface never drifts.
  </p>
  <p>
    <a href="https://www.npmjs.com/package/@caustic-ui/react"><img src="https://img.shields.io/npm/v/@caustic-ui/react?color=18181b&label=npm" alt="npm version" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-18181b" alt="MIT License" /></a>
    <a href="https://github.com/caustic-ui/caustic/actions/workflows/verify.yml"><img src="https://img.shields.io/github/actions/workflow/status/caustic-ui/caustic/verify.yml?branch=main&color=18181b&label=verify" alt="CI verify status" /></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-light.png" />
  <img src="./docs/assets/preview-light.png" alt="Caustic Lumen Cloud interactive showcase in light and dark themes" width="100%" />
</picture>

> **Documentation & Live Previews:** [caustic-ui.github.io/caustic](https://caustic-ui.github.io/caustic/) — includes the interactive SaaS showcase, full API & exception-state previews, `llms.txt`, `llms-full.txt`, and the CLI registry.

---

## Why Caustic

**Other kits ship files. Caustic ships the harness.**

- **Agent-ready design governance**: When Claude Code, Cursor, or Codex modifies most UI kits, spacing breaks, cards nest inside cards, and visual hierarchy dissolves. Caustic embeds design principles, an offline component catalog, workflow rules, an MCP server (`caustic mcp`), and a static linter (`caustic check`) so agent-written UI stays on-brand before code reaches review.
- **Production SaaS density — not marketing toys**: Built for real B2B applications, workspace frames, tables, settings rows, billing workflows, and AI approval panels across light, dark, and compact modes, including an Electron-ready `AppShell` and 11 layout primitives (`PageContainer`, `BentoGrid`, `SplitLayout`, `AutoGrid`, `ResizableSplit`, `ScrollRail`, `Cover`, `AspectFrame`, `MasonryGrid`, `OverflowCluster`, `Switcher`).
- **Discerning monochrome craft & bilingual precision**: Color is earned strictly by semantic meaning rather than decorative noise, backed by balanced English and Korean (`SUIT`) typography and a dedicated **330-icon MIT set** (`@caustic-ui/icons`) with built-in emphasis states.
- **MIT Core to verify free — clean boundaries for brand adaptation**: Every line of Core is MIT-licensed so your team can audit the code and run static checks in your own app first. Semantic token contracts sit cleanly at the boundary, letting teams adapt brand tone and density without fighting the system.

---

## Stop AI UI Drift Before Merge

Wire Caustic into your repo once so both developers and coding agents build from the same spec and lint every change before merge:

```bash
# 1. Install agent catalog, skills, and project configuration
npx @caustic-ui/cli init --client claude   # or: cursor | agents

# 2. Plan a screen layout from roles & recipes before writing JSX
npx @caustic-ui/cli plan "workspace billing settings with invoice table"

# 3. Catch nested cards, raw literal colors, unlabelled controls, and spacing drift offline
npx @caustic-ui/cli check src/
```

Example static harness check on agent-generated JSX:

```text
$ npx @caustic-ui/cli check src/billing-panel.tsx
ERR  layout-card-in-card  src/billing-panel.tsx:18  Flatten nested Card -> use hairline divider or surface contrast
ERR  token-literal        src/billing-panel.tsx:24  Replace hardcoded fill with semantic surface/intent token
```

---

## Packages (MIT Core — Free to Verify)

Caustic Core ships **5 public MIT packages** versioned in lockstep:

| Package | Role | Install |
|---|---|---|
| [`@caustic-ui/react`](./packages/react/README.md) | React 19 SaaS primitives, 11 layout primitives, unified `AppShell`, and Agent UI | `npm install @caustic-ui/react` |
| [`@caustic-ui/icons`](./packages/icons/README.md) | 330 dedicated MIT icons with `muted` / `default` / `selected` emphasis states | `npm install @caustic-ui/icons` |
| [`@caustic-ui/tokens`](./packages/tokens/README.md) | Semantic light, dark, and compact density tokens, Tailwind v4 `@theme`, and Hangul typography (`SUIT`) | `npm install @caustic-ui/tokens` |
| [`@caustic-ui/catalog`](./packages/catalog/README.md) | Machine-readable component catalog, Design Grammar v2, and `llms.txt` specs for coding agents | `npm install @caustic-ui/catalog` |
| [`@caustic-ui/cli`](./packages/cli/README.md) | Source registry CLI (`add` / `diff` / `update`), static linter (`check`), planner (`plan`), and MCP server | `npx @caustic-ui/cli init` |

---

## Requirements

- **React 19** (`^19`)
- **Tailwind CSS 4** (Vite plugin, PostCSS, or Tailwind CLI)
- **Node.js ≥ 24.19** (or Node 20+ when invoking `@caustic-ui/cli`)

---

## Quick Start

### Option A — Install packages from npm

```bash
npm install @caustic-ui/react
```

Import Caustic's stylesheet once in your Tailwind CSS entry file (do not duplicate `@import "tailwindcss";`):

```css
/* src/index.css */
@import "@caustic-ui/react/styles.css";
/* Optional self-hosted Hangul / CJK punctuation font (SUIT): */
@import "@caustic-ui/tokens/fonts.css";
```

Build a connected workspace shell (web or Electron):

```tsx
import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellSidebar,
  AppShellSidebarTrigger,
  Button,
} from '@caustic-ui/react';
import { Plus } from '@caustic-ui/icons';

export function WorkspaceApp() {
  return (
    <AppShell variant="connected" headerSpan="full" trafficLightInset>
      <AppShellHeader draggable>
        <AppShellSidebarTrigger />
        <Button size="sm" iconStart={<Plus />}>
          New workspace
        </Button>
      </AppShellHeader>
      <AppShellSidebar>Navigation</AppShellSidebar>
      <AppShellMain>Content</AppShellMain>
    </AppShell>
  );
}
```

### Option B — Own editable source files via CLI

Copy components directly into your codebase with diffable hash tracking:

```bash
npx @caustic-ui/cli init
npx @caustic-ui/cli add button card dialog app-shell
npx @caustic-ui/cli check src/
```

Common agent and maintenance commands:

```bash
npx @caustic-ui/cli diff [id]     # inspect local edits against upstream registry
npx @caustic-ui/cli update [id]   # pull registry improvements without overwriting customizations
npx @caustic-ui/cli plan <brief>  # generate layout roles and component plan
npx @caustic-ui/cli mcp           # start offline MCP server for Cursor / Claude Code / Codex
```

---

## Beyond Core: Pro Blocks & Bespoke Brand Adaptation

Caustic Core is complete, free under the MIT license, and production-ready on its own.

For teams shipping faster on recurring SaaS surfaces or needing a distinct brand identity on top of Caustic's architecture:

- **Pro SaaS & Agentic Blocks**: Multi-component domain packs with complete empty, loading, error, compact, and dark states for agent workflows, billing, RBAC, and data workbenches (distributable via private registry alongside Core).
- **Bespoke Brand Adaptation**: Custom brand token presets, domain-specific workflow blocks, and team-tailored `caustic check` / `catalog` harnesses built without breaking system consistency.

Follow releases or start a conversation in [GitHub Discussions](https://github.com/caustic-ui/caustic/discussions).

---

## Architecture & Technical Specs

For engineering rules, contrast verification methods, motion curves, and contributor checks:

- [Foundation (`docs/FOUNDATION.md`)](./docs/FOUNDATION.md) — color tokens, contrast methodology, spatial/typography/geometry rules, and page layout policies (`PL1`–`PL6`)
- [Principles (`docs/PRINCIPLES.md`)](./docs/PRINCIPLES.md) — component selection matrix, composition archetypes, and contributor rules
- [Design Grammar (`DESIGN.md`)](./DESIGN.md) — compiled Design Grammar v2 reference
- [Contributing (`CONTRIBUTING.md`)](./.github/CONTRIBUTING.md) — local setup, verification gates, and architecture roles
- [Changelog (`CHANGELOG.md`)](./CHANGELOG.md) — release history and migration notes
- [Security (`SECURITY.md`)](./.github/SECURITY.md) — vulnerability reporting policy

## License

[MIT](./LICENSE) — see [ICONS-NOTICE.md](./packages/react/ICONS-NOTICE.md) for status orb & font attribution notes.
