# How design systems feed context to LLMs / coding agents (research as of 2026-11-28)

Method: official docs pages fetched via WebFetch/WebSearch on 2026-11-28; local Caustic files read read-only.
"(unv.)" = not verified from a primary source (search snippet, third-party mirror, or page gave no detail).
Where a page did not list tool names, I say so rather than guess.

## 1. Summary table (library x artifact)

| System | llms.txt / full | per-page .md | MCP (tools) | Skill / rules | CLI / registry | Other |
|---|---|---|---|---|---|---|
| shadcn/ui | llms.txt (~111 links, no .md) | no (html pages) | local `npx shadcn@latest mcp` (tool names not documented on fetched pages) | `skills add shadcn/ui` | `shadcn info/search/view/docs/add/build`, registry JSON | Open in v0, namespaced registries, dynamic search |
| Vercel AI Elements | llms.txt (unv. content) | - | via shadcn MCP | skills.sh listing (unv.) | shadcn registry `elements.ai-sdk.dev/api/registry/registry.json` | built on shadcn registry |
| MUI | `/llms.txt`, `/material-ui/llms.txt` (per-component .md links) | yes `react-<x>.md` | local `@mui/mcp` (useMuiDocs, fetchDocs) | - | - | |
| Chakra v3 | llms.txt + llms-full + 5 scoped files | - | local `@chakra-ui/react-mcp` (7 tools + Pro) | 3 skills (builder, migrate, refactor) | - | |
| Mantine | llms.txt + llms-full.txt | yes `/llms/core-button.md` | none found on llms page | guides/llms page (unv.) | - | |
| Ant Design | llms.txt, llms-full(-cn).txt, design.md | yes `/components/<n>.md` | `antd mcp` (8 tools, 2 prompts) | SKILL.md via `npx skills add` | `@ant-design/cli` (offline v3-v6 metadata, lint, migrate) | `antd setup --client` writes configs |
| HeroUI v3 | llms.txt, -full, -components, -patterns (react/ and root) | yes, shipped inside npm package `docs/components/<n>.md` | local `@heroui/react-mcp` (6 tools) | Agent Skills, AGENTS.md, DESIGN.md (preview) | - | |
| Nuxt UI | none found (sitemap.md) | - | hosted `https://ui.nuxt.com/mcp` (13 tools) | none found | - | `X-MCP-Tools` header to restrict tools |
| Base UI | llms.txt (per-page .md links) | yes `/react/components/dialog.md` | none found | - | - | |
| Ark UI / Park UI | none found (docs URL 404) | - | none found (unv.) | - | - | |
| Radix / Radix Themes | none official found | - | community only (unv.) | - | - | |
| Atlassian ADS | llms.txt (+ llms-*.txt sets) | - | hosted `mcp.atlassian.com/v1/ads/public/mcp` + local `@atlaskit/ads-mcp` (~17 tools) | `atlassian-design-system` skill (internal) | eslint plugins, codemod CLI | a11y tools in MCP |
| GitHub Primer | none found | - | local `@primer/mcp` (19 tools) | none found | - | `lint_css` tool |
| IBM Carbon | llms.txt (exists, per setup page) | - | hosted `mcp.carbondesignsystem.com/mcp`, OAuth (docs_search, code_search, code_audit, get_charts, labs_search) | `carbon-builder` skill | - | public preview |
| Shopify Polaris | none found | - | `@shopify/dev-mcp` (Polaris web components; tools not listed) | AI Toolkit | - | env flag `POLARIS_UNIFIED` (unv.) |
| Adobe Spectrum | `react-spectrum.adobe.com/ai.md` | yes | `@react-spectrum/mcp`, `@adobe/spectrum-design-data-mcp`, `@adobe/s2-docs-mcp` | - | design-data repo | tokens + component schemas |
| Cloudscape (AWS) | llms.txt (dated 2025-10-28) | md docs | community only | - | - | |
| Fluent UI | none official found | - | official only for Blazor (`GetVersionInfo` first); React: community | - | - | |
| Material 3 / Google | none found | - | none official found | - | - | Angular itself ships llms.txt + llms-full + CLI MCP |
| Tailwind Plus / Catalyst | none official found | - | - | - | - | |
| Storybook | - | - | `@storybook/addon-mcp` (9 tools) | - | - | `/manifests/components.json`, `docs.json` |
| Figma | - | - | remote `mcp.figma.com/mcp`, 44 tools | skills, `create_design_system_rules` prompt | Code Connect | |
| Context7 | - | - | `resolve-library-id`, `query-docs` | rule text in CLAUDE.md | `ctx7` CLI | `context7.json` in repo |

## 2. Per-library details

### shadcn/ui
- MCP: `npx shadcn@latest mcp`; `shadcn mcp init --client claude` writes `.mcp.json` (Claude Code), `.cursor/mcp.json`, `.vscode/mcp.json`, Codex needs manual toml. Browses/searches/installs from registries via natural language. The docs pages I fetched do not name tools. https://ui.shadcn.com/docs/mcp
- Registry MCP requirement: only a `registry.json` index at the registry root; "works out of the box with any shadcn-compatible registry". Advice: concise descriptions, accurate `dependencies`, `registryDependencies`, kebab-case names. https://ui.shadcn.com/docs/registry/mcp
- `components.json` `registries` key: `@acme` namespaces, URL template with `{name}`, or `{url, headers}` with `${ENV}` tokens. Same MCP page.
- registry-item.json: `type` in `registry:base|block|component|font|lib|hook|ui|page|file|style|theme|item`; fields name, dependencies, registryDependencies (bare name, `@ns/item`, GitHub path, URL, local path), files[{path,type,target}], cssVars{theme,light,dark}, css (`@layer`, `@utility`, `@keyframes`, `@plugin`), envVars, docs (message shown after install), categories, meta. No rules/skills item type. https://ui.shadcn.com/docs/registry/registry-item-json
- CLI: init, add, apply, preset, view, search (alias list; `-q -l -o`), build (registry.json -> `public/r`), docs (`-b base|radix|aria`, `--json`), info (`--json`), migrate, eject. https://ui.shadcn.com/docs/cli
- Dynamic search: opt-in server-side filtering; CLI sends `q,type,limit,offset`, server returns `items[{name,type,description}]` + `pagination{total,offset,limit,hasMore}`. https://ui.shadcn.com/docs/registry/dynamic-search
- Skill: `pnpm dlx skills add shadcn/ui`. Activates on `components.json`; runs `shadcn info --json` to inject framework, Tailwind version, aliases, installed components; enforces composition rules (FieldGroup for forms, ToggleGroup for option sets); tells agent to call `shadcn docs/search` or MCP before writing. https://ui.shadcn.com/docs/skills
- llms.txt: H1 + blockquote + H2 groups; ~111 bullet links `[Title](url): desc`, links are html pages not .md, schemas are .json. https://ui.shadcn.com/llms.txt
- Open in v0: `https://v0.dev/chat/api/open?url=[registry item URL]`; does not support cssVars/tailwind props (via search result mirror, unv. page not fetched). https://ui-v4.shadcn.com/docs/registry/open-in-v0
- Notable: install-into-project (agent gets source, not a dependency), registry as the distribution channel, `info --json` as project context.

### Vercel AI Elements / v0
- AI Elements is a shadcn registry (`https://elements.ai-sdk.dev/api/registry/registry.json`), installable by shadcn CLI; has `elements.ai-sdk.dev/llms.txt` (not read; component count conflicts across sources). https://github.com/vercel/ai-elements (search result, unv. detail)
- v0 consumes registry items by URL (above). Nothing more found about a v0-specific design-system format.

### Tailwind Plus / Catalyst
- No official llms.txt or MCP found. A PR proposing `/llms.txt` for tailwindcss.com exists (merge status unknown). https://github.com/tailwindlabs/tailwindcss.com/pull/2388 (unv.)

### MUI
- MCP: `npx -y @mui/mcp@latest`; tools `useMuiDocs` (fetch docs for the relevant MUI package), `fetchDocs` (only URLs that appeared in earlier content, an anti-hallucination guard). Params/outputs not documented. https://mui.com/material-ui/getting-started/mcp/
- llms.txt: H2 sections (Components, Getting Started, Customization, Guides, Integrations, Tailwindcss, Migration), every link is a `.md` page, one per component (`react-button.md`). https://mui.com/material-ui/llms.txt (`https://mui.com/llms.txt` returned 404)

### Chakra UI v3
- MCP `@chakra-ui/react-mcp`, stdio only. Tools: `list_components`, `get_component_props`, `get_component_example`, `get_theme` (tokens), `theme_customization`, `v2_to_v3_code_review`; Pro (needs `CHAKRA_PRO_API_KEY`): `list_component_templates`, `get_component_templates`. https://chakra-ui.com/docs/get-started/ai/mcp-server
- llms.txt = index of 6 sets: `llms-full.txt` (everything) + scoped files for components, charts, styling, theming, v3 migration; notes say all generated from the docs source. https://chakra-ui.com/llms.txt
- Skills: `npx skills add https://github.com/chakra-ui/chakra-ui/tree/main/skills` -> `chakra-ui-builder`, `chakra-ui-migrate`, `chakra-ui-refactor` (critique/refactor existing code for a11y, tokens, API correctness). https://chakra-ui.com/docs/get-started/ai/skills

### Mantine
- llms.txt: sections FAQ, Core, Hooks, Form, Dates, Charts, Schedule, Guides, Theming, Styles...; every entry links to `https://mantine.dev/llms/<section>-<topic>.md` with description; single `llms-full.txt`. No MCP mention on that file. https://mantine.dev/llms.txt ; guide page https://mantine.dev/guides/llms (listed in search, not read)

### Ant Design
- `@ant-design/cli` (>= 6.3.5) `antd mcp`: 8 tools `antd_list`, `antd_info` (props), `antd_doc`, `antd_demo` (runnable examples), `antd_token`, `antd_design_md`, `antd_semantic` (DOM structure and styling hooks), `antd_changelog` (API changes across versions); prompts `antd-expert`, `antd-page-generator`; `--version 5.20.0` pins the antd version. https://ant.design/docs/react/mcp.md
- `antd setup --client claude|cursor|vscode|codex --mode mcp|skill|both [--dry-run|--check|--write-instructions]`: writes agent config for you.
- For agents page: llms.txt, llms-full(.-cn).txt, `design.md` (visual language, component archetypes, tokens), SKILL.md (`npx skills add ant-design/ant-design-cli`), offline CLI for v3-v6 with lint and migrate, per-page `https://ant.design/components/<name>.md`. https://ant.design/docs/react/for-agents.md
- Notable: the most complete package in the set (static + MCP + CLI + skill + installer + design.md).

### HeroUI v3
- MCP `@heroui/react-mcp` (stdio, Node 22): `list_components`, `get_component_docs` (anatomy, props, examples, patterns), `get_component_source_code`, `get_component_source_styles` (CSS), `get_theme_variables` (light/dark), `get_docs`. https://www.heroui.com/docs/react/getting-started/mcp-server
- llms files: `heroui.com/react/llms.txt`, `llms-full.txt`, `llms-components.txt`, `llms-patterns.txt` (+ root variants incl. Native). Docs also ship inside the npm package: `node_modules/@heroui/react/docs/components/<name>.md`, with `docs/llms.txt` routing tasks to pages (offline, version-matched). Nav lists Agent Skills, AGENTS.md (preview), DESIGN.md (preview), "Theming for agents". https://www.heroui.com/docs/ui-for-agents/llms-txt

### Nuxt UI
- Hosted HTTP MCP `https://ui.nuxt.com/mcp`. 13 tools: `search-components`, `search-composables`, `search-icons`, `get-component` (with `sections` filter: usage/examples/API/theme/changelog), `get-component-metadata` (props, slots, events only), `search-documentation`, `get-documentation-page` (optional h2 filter), `list-templates`, `get-template`, `list-examples`, `get-example`, `get-migration-guide`. `X-MCP-Tools` header restricts exposed tools. https://ui.nuxt.com/docs/getting-started/ai/mcp
- Notable: section filters and a metadata-only tool are token-saving tricks.

### Base UI, Radix, Ark/Park
- Base UI: llms.txt with per-page `.md` (Overview, Handbook, Components, Utilities); includes a note telling the agent to convert Tailwind v4 examples to v3 based on package.json. No MCP found. https://base-ui.com/llms.txt
- Radix / Radix Themes: no official artifact found; only community MCPs (e.g. `@gianpieropuleo/radix-mcp-server`, unv.). Algolia DocSearch MCP indexes radix docs (generic).
- Ark UI: `ark-ui.com/docs/guides/mcp` returned 404; none found. Park UI: none found.

### Atlassian Design System
- Hosted MCP `https://mcp.atlassian.com/v1/ads/public/mcp`, or `npx -y @atlaskit/ads-mcp` (early access). Tools: `ads_get_all_tokens`, `ads_search_tokens`, `ads_get_all_components`, `ads_search_components`, `ads_get_all_icons`, `ads_search_icons`, `ads_plan` (tokens+icons+components in one call), fallback `atlaskit_get_/search_components|hooks|utilities`, accessibility `ads_analyze_a11y` (axe-core on code), `ads_analyze_localhost_a11y`, `ads_get_a11y_guidelines`, `ads_suggest_a11y_fixes`. Source: pkgstats mirror of the README https://www.pkgstats.com/pkg:@atlaskit/ads-mcp (secondary). The tool list is in the README; llms.txt confirms the MCP exists.
- llms.txt: sections Core Packages, Development Tools (ESLint plugins, codemod CLI, MCP, skill), Design Tools (Figma plugin), Documentation + "other sets" (`llms-*.txt`). https://atlassian.design/llms.txt
- Skill `atlassian-design-system`: progressive disclosure, MCP workflows, generated from the same content; internal only.
- Notable: get-all (inventory) vs search split; a combined `ads_plan` tool; a11y checking as MCP tools.

### GitHub Primer
- `@primer/mcp` (stdio, Node 20): 19 tools: `list_components`, `get_component`, `get_component_examples`, `get_component_usage_guidelines`, `get_component_accessibility_guidelines`, `list_patterns`, `get_pattern`, `find_tokens`, `get_token_group_bundle`, `get_design_token_specs`, `get_token_usage_patterns`, `lint_css` (checks CSS for token use), `get_color_usage`, `get_typography_usage`, `list_icons`, `get_icon`, `init`, `primer_coding_guidelines`, `review_alt_text`. https://primer.style/product/getting-started/foundations/mcp
- Separate `@primer/brand-mcp` (version-aware) exists. No skill found.
- Notable: guidance split into usage vs accessibility per component; validation as a tool (`lint_css`).

### IBM Carbon
- Hosted `https://mcp.carbondesignsystem.com/mcp`, OAuth via IBMid or token+session id; tools named on the setup page: `docs_search`, `code_search`, `get_charts`, `labs_search`, `code_audit` (+ unnamed write tools). Skill `carbon-builder`. Docs pages: Concepts, Prompts, "Token conservation". https://carbondesignsystem.com/developing/carbon-mcp/onboarding-and-setup/
- llms.txt: setup page says one exists (URL not captured). Public preview.

### Shopify Polaris
- `npx -y @shopify/dev-mcp@latest` covers Polaris web components plus Admin GraphQL; tool names not on the fetched page. https://shopify.dev/docs/api/polaris/using-mcp ; changelog https://shopify.dev/changelog/posts/the-shopifydev-mcp-server-now-supports-polaris-web-components.md (search result). No Polaris llms.txt found.

### Adobe Spectrum, Cloudscape, Fluent, Material
- Spectrum: `@adobe/spectrum-design-data-mcp` (tokens + component schemas), `@adobe/s2-docs-mcp`, `@react-spectrum/mcp`; `react-spectrum.adobe.com/ai.md`; "agent-surface" spec at https://opensource.adobe.com/spectrum-design-data/spec/agent-surface/ (search results, not read; unv.).
- Cloudscape: llms.txt, guide https://cloudscape.design/gen-ai/ai-tools/llms-txt-files/ ; MCP is community only.
- Fluent UI: official MCP only for Blazor (README recommends starting with `GetVersionInfo`); React MCPs are community. Microsoft CoreAI design system guide: fetch llms.txt once, then only needed pages https://microsoft.github.io/coreai-design-system/guides/AgentWorkflow/ (search result, unv.).
- Material 3 / Google: none official found. Angular publishes llms.txt + llms-full.txt + experimental CLI MCP https://angular.dev/ai/develop-with-ai (search result).

## 3. Cross-cutting patterns

### llms.txt (llmstxt.org, spec v2)
- Format: optional BOM, H1 (only required element), blockquote summary, optional prose, H2 sections of `[name](url): notes`. An H2 named "Optional" marks skippable links. Can live at any subpath (most specific wins). Pages should have clean markdown twins (`page.md`, `index.md`); discovery through `rel="alternate" type="text/markdown"` and `rel="describedby"` (HTML link or HTTP Link header). https://llmstxt.org/
- The spec page I fetched did not mention llms-full; in practice it is a convention: one file with everything (Chakra, Mantine, Ant, HeroUI, Angular).
- Real-world patterns: index of per-component `.md` (MUI, Mantine, Base UI, Ant); scoped bundles (Chakra, HeroUI: components/patterns/styling/theming/migration); docs shipped inside the npm package so version matches (HeroUI); html links with no md (shadcn: weaker).

### MCP server shapes (tool vocabulary converges)
- Inventory: `list_components` (Chakra, HeroUI, Primer, Ant, ADS get_all).
- Search: `search-*`, `find_tokens`, `ads_search_*`, `docs_search`.
- Per-component API only: `get_component_props`, `get-component-metadata`, `antd_info`.
- Docs/guidance: `get_component_docs`, `get_component_usage_guidelines`, `get_component_accessibility_guidelines`.
- Examples/source: `get_component_example`, `get_component_source_code/styles`, `antd_demo`, `get-example`.
- Tokens: `get_theme`, `get_theme_variables`, `antd_token`, Primer token tools.
- Validation: `lint_css` (Primer), `code_audit` (Carbon), `ads_analyze_a11y` (ADS), `review_alt_text` (Primer).
- Migration: `v2_to_v3_code_review`, `get-migration-guide`, `antd_changelog`.
- Prompts: `antd-expert`, `antd-page-generator`, Figma `create_design_system_rules`.
- Token-saving tricks: section filters (Nuxt), metadata-only tool, `fetchDocs` restricted to already-seen URLs (MUI), tool allow-list header (Nuxt), "token conservation" docs (Carbon), a combined `plan` tool (ADS), Storybook `docs-show` returning first 3 stories + index of rest.
- Delivery: local stdio via `npx` is the norm (MUI, Chakra, HeroUI, Primer, Ant, ADS-local); hosted HTTP is rarer (Nuxt, ADS, Carbon with OAuth, Figma). Config writers: `shadcn mcp init`, `antd setup`.

### Storybook MCP / manifests
- `npx storybook add @storybook/addon-mcp`; server at `http://localhost:6006/mcp`. Toolsets: Development (`stories-changed`, `get-storybook-story-instructions`, `stories-preview`, `stories-find-by-component`, `review-create`), Docs (`docs-show`, `docs-show-story`, `docs-list`; need components manifest), Testing (`test-run` returns a11y issues + how to fix). https://storybook.js.org/docs/ai/mcp/overview.md
- Components manifest `/manifests/components.json`: per component id, name, path, stories[{id,name,snippet}], import, description, jsDocTags, reactDocgen{props{required,tsType,description,defaultValue}}, subcomponents; from CSF static analysis + react-docgen(-typescript). `/manifests/docs.json` for MDX. Preview schema, not stable. Exclude with `!manifest` tag. https://storybook.js.org/docs/ai/manifests.md
- Caustic's catalog.json is the same idea with more routing data.

### Figma
- Remote `https://mcp.figma.com/mcp` (44 tools). Key for design systems: `get_design_context` (code+context for selection, default React+Tailwind), `get_variable_defs`, `search_design_system`, `get_code_connect_map`, `add_code_connect_map`, plus Code Connect suggestion tools; `use_figma`, `generate_figma_design`, `html_to_figma`. Prompt `create_design_system_rules` emits a rules file for CLAUDE.md / AGENTS.md / `.cursor/rules/*.mdc`. https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ ; rules skill https://developers.figma.com/docs/figma-mcp-server/skill-create-design-system-rules
- Code Connect: maps Figma components to real code components so generated code reuses them (details page not read; unv. mapping file format).

### Context7
- MCP tools `resolve-library-id(query, libraryName)` and `query-docs(libraryId, query, language?)`; CLI `ctx7 library|docs`; library defined by `context7.json` in repo root (fields not read; see https://context7.com/docs/adding-libraries). Version matched from prompt. Recommends a rule in CLAUDE.md ("use Context7 for library docs"). https://github.com/upstash/context7

### Agent skills / rules files
- Agent Skills open standard (folder with SKILL.md; released Dec 2025 per secondary sources): https://github.com/agentskills/agentskills (spec site agentskills.io, unv.). `npx skills add <repo|path>` (Vercel Labs `skills` CLI) installs across 40+ agents (secondary). Libraries using it: shadcn, Chakra (3 skills), Ant, Carbon, ADS (internal).
- AGENTS.md / CLAUDE.md snippets: HeroUI tells users to add a line pointing the agent to llms.txt; Context7 and Figma emit rules. Pattern: the library ships a rule/skill that says "look up, do not guess".

### Tokens
- W3C DTCG Format Module 2025.10 is stable (published 2025-10-28, Community Group report, not W3C standard track); Resolver Module for sets/themes. https://www.designtokens.org/tr/2025.10/ ; https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/ . No library found exposing DTCG specifically for agents, but Spectrum design-data and Ant `design.md` are analogues. Google Labs `@google/design.md` spec is referenced by Atelier (unv.).

### Validation / lint of agent output
- Primer `lint_css`, Carbon `code_audit`, ADS axe tools, Ant CLI lint, Chakra `chakra-ui-refactor` skill. Third-party: Deslint (ESLint plugin + CLI + MCP, 20 rules for arbitrary colours/spacing/WCAG), @vizlint/eslint-plugin, Atelier (unv. all). Google Research paper on hybrid UI linting https://research.google/pubs/ai-is-not-enough-a-hybrid-technical-approach-to-ai-adoption-in-ui-linting-with-heuristics/ . No established public eval benchmark for design-system compliance of generated UI found. Smashing Magazine (2026-06) "How To Make Your Design System AI-Ready": closed-set tokens idea (secondary, not read in full) https://smashingmagazine.com/2026/06/how-make-design-system-ai-ready/

## 4. Caustic today (read-only, ~/projects/caustic-ds)

- Catalog (`packages/catalog`): 100 hand-written entries in `src/entries/*.ts` (schema in `src/schema.ts`: id, intent <=160 chars, roles (max 2) + alsoFits, placement, keywords, pairs, consider[{id,when}], guidance (<=3 sentences), optional detail). Everything derivable (props, variants, parts, events, keyboard, a11y, examples with code, uses/usedBy) is generated from `@caustic/spec` + source by `build.ts`. Output `dist/catalog.json` (1.58 MB, version 1.0.0, 46 roles, 7 recipes, tokens by group) and `dist/llms.txt` (16.6 KB, grouped by role, one line per component, tells agent to use the CLI). Exports `./catalog.json`, `./llms.txt`. `catalog:check` guards drift.
- Recipes (7 screen layouts: agent-session, analytics-dashboard, canvas-review, design-editor, design-to-code, theme-editor, workspace-settings): regions by placement with roles and suggested components.
- CLI (`@caustic/cli`, bin `caustic`, Node >=20, offline): `list [--tree|--role|--category|--placement]`, `find "<need>"` (ranked + "also consider"), `show <id> --depth brief|api|full`, `roles`, `recipes`, `tokens [group]`, `check <files> [--rules --github --advisory --list-rules]`, `init` (copies skill into `.claude/skills/caustic`). Every command `--json`; exit codes 0/1/2.
- `caustic check` rules: token-unknown-class, token-literal, token-dark-variant, component-unknown, prop-unknown, prop-invalid-value, prop-deprecated, prop-missing-label, compose-outside-parent, compose-reinvented; line-level suppression with required reason; `.caustic/config.json`; `--github` annotations.
- Skill (`skills/caustic/SKILL.md` + reference/check,composition,critique,recipes,routing; tokens.md referenced): 6-step workflow (shape, route, expand, build, check, critique), routing philosophy ("roles describe fit, not permission", defaults to question). Shipped inside `@caustic/cli` via prepack.
- Specs (`packages/spec/src/specs/*.spec.ts`, ~100 files): per component id/purpose/slots/variants/sizes/states/props/events/styles (expected token per slot and state)/behavior scenarios/a11y/policies/examples/usage. Source of truth; usage deliberately not copied to agent output (internal history).
- Docs: `apps/docs/src/pages/agents.tsx` "For agents" page (CLI commands table, sample session, skill). Its sample shows "116 components" while the current catalog has 100: stale number, check. No llms.txt or per-page .md is served from the docs site (grep found no llms hit under apps/docs other than the page).
- Gateway (`packages/gateway`): internal verification (not agent-facing).

## 5. Gaps and options

### What Caustic lacks relative to best practice
1. No MCP server. Every competitor with strong agent support (Ant, Primer, ADS, Chakra, HeroUI, Nuxt, Carbon, Storybook, Figma) exposes tools; Caustic's CLI works, but agents without shell or sandboxed hosts (an app's embedded agent runtime) benefit from tool-call form with schemas.
2. No per-component markdown (`<id>.md`) or `llms-full.txt`; llms.txt is index-only and pushes the agent to the CLI. Offline/no-shell agents and Context7-style indexers cannot get depth.
3. No hosted docs artifacts (docs site does not serve llms.txt, catalog.json, or .md twins; no `rel=alternate`).
4. Tokens are only listed as utility names, no values/semantic meaning export; no DTCG export; no `design.md`-style visual-language summary (Ant `design.md`, HeroUI DESIGN.md).
5. No a11y/runtime validation tool (ADS axe, Storybook `test-run`); `check` is static only.
6. No migration/changelog tool (Ant `antd_changelog`, Chakra v2->v3); matters once Caustic gets a 2.0.
7. No project-aware context step (shadcn `info --json`: installed version, Tailwind version, aliases); no `caustic doctor` verifying `@caustic/react` version vs catalog version.
8. No installer for multiple clients (`antd setup`, `shadcn mcp init`); `init` only copies the skill. No AGENTS.md / CLAUDE.md snippet generator or Figma-style rules file.
9. Visual/composition examples: catalog has example code, but no whole-screen examples beyond recipes (Nuxt `list-examples`, templates).
10. No eval harness measuring whether agents using the context produce compliant UI (also absent industry-wide).
11. Minor: catalog.json is 1.58 MB; MCP tools should return slices (already modelled by `--depth`).

### Strengths vs peers (keep)
Role/placement routing + `consider` + `find` ranking is richer than any peer's search. `check` is a stronger, rule-based validator than most (comparable only to Carbon `code_audit`, Primer `lint_css`). Progressive depth, offline operation, JSON everywhere, exit-code contract, generated-not-written API data (no drift).

### Ranked options
1. **Thin MCP server over the existing catalog** (`@caustic/mcp`, local stdio via `npx`; later optional HTTP). Effort M. Value high. Tools mirroring the CLI: `caustic_list`, `caustic_find`, `caustic_show(ids, depth)`, `caustic_roles`, `caustic_recipes`, `caustic_tokens`, `caustic_check(code|files)`; prompts `caustic-builder`. Reuse CLI core functions (no new data). Follows Primer, Ant, Chakra, HeroUI, Nuxt (section filters, X-MCP-Tools-style allow-list, metadata-only depth). Also `caustic setup --client` writer as in `antd setup`/`shadcn mcp init`.
2. **Generate markdown twins and llms-full from the catalog** at build time: `dist/components/<id>.md` (intent, roles, import, props table, variants, parts, events, keyboard, a11y, example code, consider, guidance), `dist/llms.txt` with links to them plus an `## Optional` section, `llms-full.txt`, role-scoped bundles (`llms-components.txt`, `llms-patterns.txt` from recipes, `llms-tokens.txt`). Ship inside `@caustic/catalog` (version-matched, like HeroUI) and serve from the docs site. Effort S-M. Value high (works with any agent, Context7, no shell). Follows llmstxt.org, MUI, Mantine, HeroUI, Chakra.
3. **Add `caustic info --json` / `doctor` and make the skill call it first**: installed `@caustic/react` and catalog versions, Tailwind version, theme path, whether `.caustic/config.json` exists. Effort S. Value medium-high (prevents version-skewed advice). Follows shadcn `info`/skill, Ant `--version` pinning.
4. **Token export**: `tokens.json` in DTCG 2025.10 (values, light/dark via resolver or modes, descriptions, semantic role per token), plus `caustic tokens --values --json`, plus a short `DESIGN.md` (visual language, "one accent, agent light", dos/don'ts) referenced from llms.txt. Effort M. Value medium-high. Follows DTCG, Ant `design.md`, HeroUI DESIGN.md, Primer token tools, Spectrum design-data.
5. **Rules-file generator** (`caustic init --rules claude|agents|cursor`): 10-15 line snippet for CLAUDE.md/AGENTS.md/`.cursor/rules` pointing to llms.txt, `caustic find`, `caustic check` before finishing; also package skill for `npx skills add` (publish the skill folder path). Effort S. Value medium. Follows HeroUI AGENTS.md, Figma `create_design_system_rules`, shadcn/Chakra/Ant skills.
6. **Extend `check` toward runtime a11y and ship it as an MCP tool** (axe-core over a rendered story or Playwright page, through the spec `behavior.scenarios` that already exist). Effort L. Value medium-high. Follows ADS `ads_analyze_a11y`, Storybook `test-run`. Lower-effort step: reuse spec scenarios in a headless `caustic verify`.
7. **Components manifest for Storybook-style consumers / Context7**: publish `context7.json` + register library; expose catalog as `components.json` in Storybook manifest shape for tools that already read it. Effort S. Value low-medium. Follows Context7, Storybook manifests.
8. **Registry/install-into-project flow** (shadcn-style `registry.json` for recipes and blocks: screens as installable files with `registryDependencies`). Effort L. Value medium (apps that consume the npm package do not need copies; relevant only if recipes become code templates). Follows shadcn registry, Nuxt templates, Chakra Pro templates.
9. **Migration/changelog tool** (`caustic changelog --from 1.0 --to 2.0`, codemod via `check --fix` for `prop-deprecated`). Effort M. Value low now, rises with versions. Follows Ant `antd_changelog`, Chakra migrate skill.
10. **Eval harness** (fixed briefs, run agent with/without context, score by `caustic check` + component coverage + visual diff). Effort L. Value high for deciding between options, but no external standard exists. Cheap first cut: 20 briefs x `check` error count.
11. **Housekeeping**: fix stale "116 components" in `apps/docs/src/pages/agents.tsx` (catalog says 100); serve `catalog.json`/`llms.txt` from the docs site and add `<link rel="alternate" type="text/markdown">` / `describedby`.

Suggested order: 2 (S-M) and 3 (S) first, then 1 (M) and 5 (S), then 4. Items 6, 8, 10 only when the first set is in use.
