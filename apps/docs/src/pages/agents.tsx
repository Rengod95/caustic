import type { ReactNode, JSX } from 'react';
import { Fragment } from 'react';
import { Table, type TableColumn, type TableRow } from '@caustic-ui/react';
import { catalog, categoryNames, componentIds } from '../data.ts';
import { assetHref, hrefFor } from '../router.ts';
import { Bullets, Mono, Page, PageHeader, Section, SpecActions } from '../ui.tsx';

// "For agents": how a coding agent builds with Caustic. Consumer-facing; it describes the CLI and the skill, never
// the internal authoring process.

function Code({ label, children }: { label: string; children: string }) {
  return (
    <pre
      aria-label={label}
      className="m-0 overflow-x-auto rounded-md bg-bg-sunken px-16 py-14 font-mono text-code text-text shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]"
    >
      <code>{children}</code>
    </pre>
  );
}

const commandColumns: TableColumn[] = [
  { key: 'command', header: 'Command' },
  { key: 'gives', header: 'What it gives' },
];

const commandRows: TableRow[] = [
  {
    id: 'status',
    command: 'caustic',
    gives:
      'Status: catalog version, component count, roles and the next commands. Changes nothing.',
  },
  {
    id: 'list',
    command: 'npx @caustic-ui/cli list --tree',
    gives: 'Every component by category and role, one line each, so nothing stays invisible.',
  },
  {
    id: 'find',
    command: 'npx @caustic-ui/cli find "<need>"',
    gives: 'Components ranked for a need in plain words, plus siblings to also consider.',
  },
  {
    id: 'show',
    command: 'npx @caustic-ui/cli show <ids> --depth brief|api|full',
    gives: 'Progressive detail: intent and fit, then props and parts, then examples with code.',
  },
  {
    id: 'roles',
    command: 'npx @caustic-ui/cli roles [role]',
    gives: 'The role taxonomy, or the components that serve one role.',
  },
  {
    id: 'recipes',
    command: 'npx @caustic-ui/cli recipes [id]',
    gives: 'Screen recipes: regions, roles and the components that usually fill them.',
  },
  {
    id: 'tokens',
    command: 'npx @caustic-ui/cli tokens [group]',
    gives: 'The token utilities you may use, by group.',
  },
  {
    id: 'prompt',
    command: 'npx @caustic-ui/cli prompt <id|recipe>',
    gives:
      'One prompt that installs and fits a component or a screen: both install paths, fit rules, what not to change, checks and the source.',
  },
  {
    id: 'info',
    command: 'npx @caustic-ui/cli info',
    gives:
      'Installed Caustic packages and versions, catalog digest, tokens version and skill. Run it before writing code.',
  },
  {
    id: 'values',
    command: 'npx @caustic-ui/cli tokens --values',
    gives: 'Semantic colors with light and dark values and where to use each.',
  },
  {
    id: 'fonts',
    command: 'npx @caustic-ui/cli fonts [cdn|local|next|system]',
    gives:
      'Configures Geist, Geist Mono, and SUIT Variable fonts (auto-detects Electron, Next.js, or web; local downloads SHA-256-verified SUIT).',
  },
  {
    id: 'plan',
    command: 'npx @caustic-ui/cli plan "<requirement>"',
    gives:
      'A screen composition for a requirement: the matching recipe, regions with components and roles, install commands and prompts.',
  },
  {
    id: 'mcp',
    command:
      'npx -y -p @caustic-ui/cli -p @modelcontextprotocol/sdk@1.32.2 npx @caustic-ui/cli mcp',
    gives:
      'A local MCP server on stdio with the same lookups: list, find, info, prompt, tokens, check and plan.',
  },
  {
    id: 'client',
    command: 'npx @caustic-ui/cli init --client claude|agents|cursor',
    gives:
      'Writes a marked Caustic block into CLAUDE.md, AGENTS.md or .cursor/rules/caustic.mdc, with the MCP setup. Run it again to refresh the block.',
  },
  {
    id: 'add',
    command: 'npx @caustic-ui/cli add <ids>',
    gives:
      'Copies components, or a whole screen with add recipe-<id>, from the registry into the app, with what they depend on.',
  },
  {
    id: 'check',
    command: 'npx @caustic-ui/cli check <files>',
    gives:
      'Static check against the tokens and the component APIs. Exit 0 clean, 1 errors to fix, 2 could not read the input.',
  },
];

const renderCommand = (row: TableRow, column: TableColumn): ReactNode =>
  column.key === 'command' ? (
    <Mono>{String(row.command)}</Mono>
  ) : (
    <span className="text-text-secondary">{String(row.gives)}</span>
  );

const recipeId = 'design-editor';
const recipe = catalog.recipes[recipeId];
const recipeLines = recipe
  ? [
      `${recipe.title} (${recipeId})`,
      ...recipe.regions.map((region) => `  ${region.placement}: ${region.purpose}`),
    ]
  : [];

const session = `$ npx @caustic-ui/cli
Caustic catalog ${catalog.version}, ${componentIds.length} components, ${Object.keys(catalog.roles).length} roles, ${Object.keys(catalog.recipes).length} recipes, ${categoryNames.length} categories
next:
  npx @caustic-ui/cli list --tree               the whole component set by category and role
  npx @caustic-ui/cli find "<need>"             route a need to fitting components
  npx @caustic-ui/cli show <id…> --depth api    props, variants, events (full: + example code)
  npx @caustic-ui/cli roles | recipes | tokens  the role taxonomy, screen layouts, token utilities
  npx @caustic-ui/cli prompt <id|recipe>        a ready prompt that installs and fits a component or a screen
  npx @caustic-ui/cli plan "<requirement>"      a screen composition: recipe, components, install, prompts
  npx @caustic-ui/cli info                      installed versions, catalog digest, tokens and skill
  npx @caustic-ui/cli check <files…>            check code against the tokens and the component API

$ npx @caustic-ui/cli recipes ${recipeId}
${recipeLines.join('\n')}

$ npx @caustic-ui/cli find "mode switch in the titlebar" --limit 2
find "mode switch in the titlebar"
 1. segmented-control  SegmentedControl, choice.single (+navigation.local, input.pick)
      Switch between two to five short, mutually exclusive views or modes in place.
 2. switch             Switch, choice.toggle (+property.editor)
      Turn a setting on or off with an effect that applies at once, with no save step.
also consider:
  - tabs: the choice swaps a whole panel of content under it (from segmented-control)
  - select: there are more than five options or the labels are long (from segmented-control)
next: npx @caustic-ui/cli show segmented-control switch --depth api

$ npx @caustic-ui/cli show segmented-control layer-tree side-panel --depth api
…props, parts, events, keyboard and label requirements…

$ npx @caustic-ui/cli check src/editor.tsx
src/editor.tsx
  line 42: [token-literal] className="bg-[#0a84ff]"
    → use a semantic colour utility, for example bg-surface-inverse
1 error, 0 warnings`;

const workflow: { name: string; text: ReactNode }[] = [
  { name: 'Shape', text: 'Split the screen into regions, or start from a recipe.' },
  {
    name: 'Route',
    text: (
      <>
        For each region, <Mono>npx @caustic-ui/cli find</Mono> the need, or scan{' '}
        <Mono>npx @caustic-ui/cli list --tree</Mono>.
      </>
    ),
  },
  {
    name: 'Expand',
    text: (
      <>
        <Mono>npx @caustic-ui/cli show &lt;ids&gt; --depth api</Mono>; <Mono>full</Mono> only for
        what it builds with.
      </>
    ),
  },
  { name: 'Build', text: 'Compose parts inside their parents and style with token utilities.' },
  {
    name: 'Check',
    text: (
      <>
        <Mono>npx @caustic-ui/cli check</Mono> and fix every error.
      </>
    ),
  },
  {
    name: 'Critique',
    text: 'One pass against the principles: hierarchy, density, emphasis in ink, depth, focus.',
  },
];

export function AgentsPage(): JSX.Element {
  return (
    <Page>
      <PageHeader
        eyebrow="Agents & Grammar"
        title="Building with Caustic"
        lead="Route UI requirements to components, expand props on demand, and verify tokens and component APIs offline with the CLI and MCP server."
        actions={<SpecActions mdPath="llms.txt" copyLabel="Copy llms.txt" viewLabel="llms.txt" />}
      />

      <Section
        id="setup"
        title="Setup"
        description="Install the CLI beside @caustic-ui/react and install the skill."
      >
        <Code label="Install">{`pnpm add @caustic-ui/react
pnpm add -D @caustic-ui/cli
npx @caustic-ui/cli        # status and next commands
npx @caustic-ui/cli init   # install skill and write caustic.json`}</Code>
        <Bullets
          items={[
            <Fragment key="skill">
              The skill lives in <Mono>skills/caustic/</Mono>: <Mono>SKILL.md</Mono> holds the
              workflow and command map, with references loaded per step (routing, composition,
              tokens, check rules, critique, recipes).
            </Fragment>,
            <Fragment key="init">
              <Mono>npx @caustic-ui/cli init</Mono> installs into{' '}
              <Mono>.claude/skills/caustic/</Mono> (use <Mono>--dir</Mono> for another skills
              folder). <Mono>npx @caustic-ui/cli init --client claude</Mono> (or{' '}
              <Mono>agents</Mono>, <Mono>cursor</Mono>) writes the Caustic block into{' '}
              <Mono>CLAUDE.md</Mono>, <Mono>AGENTS.md</Mono>, or <Mono>.cursor/rules/caustic.mdc</Mono>.{' '}
              <Mono>@caustic-ui/react</Mono> also ships <Mono>AGENTS.md</Mono>.
            </Fragment>,
            <Fragment key="plain-text">
              Plain-text endpoints served by this site:{' '}
              <a href={assetHref('llms.txt')}>
                <Mono>/llms.txt</Mono>
              </a>
              ,{' '}
              <a href={assetHref('llms-full.txt')}>
                <Mono>/llms-full.txt</Mono>
              </a>
              ,{' '}
              <a href={assetHref('guide.md')}>
                <Mono>/guide.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('tokens.md')}>
                <Mono>/tokens.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('DESIGN.md')}>
                <Mono>/DESIGN.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('grammar.md')}>
                <Mono>/grammar.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('design-language.md')}>
                <Mono>/design-language.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('principles.md')}>
                <Mono>/principles.md</Mono>
              </a>
              ,{' '}
              <a href={assetHref('foundation/space.md')}>
                <Mono>/foundation/&lt;slug&gt;.md</Mono>
              </a>
              , and <Mono>/components/&lt;id&gt;.md</Mono> (or <Mono>Accept: text/markdown</Mono>{' '}
              on <Mono>/components/&lt;id&gt;</Mono> when supported). The same data is packaged in{' '}
              <Mono>@caustic-ui/catalog</Mono> and <Mono>catalog.json</Mono>.
            </Fragment>,
          ]}
        />
      </Section>

      <Section
        id="grammar"
        title="Design grammar & principles"
        description="Authoritative specifications for tokens, composition rules, and live scale specimens."
      >
        <div className="grid grid-cols-1 gap-12 min-[640px]:grid-cols-3">
          <a
            href={hrefFor.designLanguage}
            className="grid gap-6 rounded-lg bg-surface p-16 no-underline transition-colors duration-quick hover:bg-surface-raised"
          >
            <span className="font-ui text-title-sm font-medium text-text">Design language</span>
            <span className="font-ui text-small text-text-secondary">
              Ink hierarchy, typography, spacing, and surface grammar.
            </span>
          </a>
          <a
            href={hrefFor.principles}
            className="grid gap-6 rounded-lg bg-surface p-16 no-underline transition-colors duration-quick hover:bg-surface-raised"
          >
            <span className="font-ui text-title-sm font-medium text-text">Principles</span>
            <span className="font-ui text-small text-text-secondary">
              Component composition rules, variant contracts, and review checks.
            </span>
          </a>
          <a
            href={hrefFor.foundation('space')}
            className="grid gap-6 rounded-lg bg-surface p-16 no-underline transition-colors duration-quick hover:bg-surface-raised"
          >
            <span className="font-ui text-title-sm font-medium text-text">Foundations</span>
            <span className="font-ui text-small text-text-secondary">
              Live token specimens for spacing, color, typography, and motion.
            </span>
          </a>
        </div>
      </Section>

      <Section id="cli" title="The CLI" description="Every command also prints JSON with --json.">
        <Table
          aria-label="caustic commands"
          columns={commandColumns}
          rows={commandRows}
          renderCell={renderCommand}
        />
      </Section>

      <Section
        id="workflow"
        title="The workflow"
        description={`${workflow.length} steps. Expand context one step at a time for only the components in use.`}
      >
        <ol className="m-0 grid list-decimal gap-8 pl-20 font-ui text-body text-text-secondary">
          {workflow.map((step) => (
            <li key={step.name}>
              <b className="font-medium text-text">{step.name}.</b> {step.text}
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="routing"
        title="Fit, not prohibition"
        description="Roles guide component selection without blocking valid overrides."
      >
        <Bullets
          items={[
            'Every component defines primary roles (choice.single, agent.request, property.editor) plus secondary applied roles.',
            '“Also consider” highlights sibling components for adjacent use cases.',
            'A brief may adapt a component to another role while preserving its accessibility contract and documenting why.',
            'Flag uniform card-and-button layouts during critique rather than treating them as defaults.',
          ]}
        />
      </Section>

      <Section
        id="session"
        title="An example session"
        description="An agent building a design editor screen."
      >
        <Code label="Example session">{session}</Code>
      </Section>
    </Page>
  );
}
