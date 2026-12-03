// `caustic mcp`: a thin MCP server on stdio over the functions the commands already use. It adds no data of its own: every
// tool reads the catalog (list, find, info, tokens, plan), the project (prompt source) or the code (check) the way the CLI
// does. Nothing is written to stdout except protocol messages.
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { promptFor, type Catalog } from '@caustic-ui/catalog';
import { closest, UsageError } from './args.ts';
import { component, DEPTHS, showData, type Depth } from './show.ts';
import { InputError, run as runCheck } from './check/index.ts';
import { find } from './find.ts';
import { fontSetupGuidance } from './fonts.ts';
import { grammarDomainMarkdown, readGrammarJson, readGrammarMarkdown } from './info.ts';
import { planFor } from './plan.ts';
import { readComponentSource } from './prompt.ts';
import { semanticTokens } from './values.ts';

type Args = Record<string, unknown>;
type Tool = {
  name: string;
  description: string;
  inputSchema: { type: 'object'; properties: Record<string, unknown>; required?: string[] };
};

const id = {
  type: 'string',
  description: 'Component id (for example "button"); the name or an export name also works.',
};

export const TOOLS: Tool[] = [
  {
    name: 'list_components',
    description: 'List components with id, name, roles and intent. Filter by category or role.',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string' },
        role: { type: 'string', description: 'A role or a role family, for example "choice".' },
      },
    },
  },
  {
    name: 'find_components',
    description:
      'Route a need in plain words to ranked components. Describe the task, not a widget name.',
    inputSchema: {
      type: 'object',
      properties: { need: { type: 'string' }, role: { type: 'string' }, limit: { type: 'number' } },
      required: ['need'],
    },
  },
  {
    name: 'component_info',
    description:
      'Props, variants, events and parts of a component. depth: brief, api (default) or full (adds guidance and examples).',
    inputSchema: {
      type: 'object',
      properties: { id, depth: { type: 'string', enum: [...DEPTHS] } },
      required: ['id'],
    },
  },
  {
    name: 'prompt',
    description:
      'One prompt that installs a component or builds a recipe screen, with the rules, the checks and the source.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Component or recipe id.' },
        source: { type: 'boolean', description: 'Include the component source (default true).' },
      },
      required: ['id'],
    },
  },
  {
    name: 'tokens',
    description:
      'Token utility names by group (including Geist & SUIT Variable font setup guidance for cdn, next, local/Electron, and system on group="font" or unfiltered), or with values=true the semantic colors with light and dark values and their use.',
    inputSchema: {
      type: 'object',
      properties: {
        group: { type: 'string' },
        values: { type: 'boolean' },
        theme: { type: 'string', enum: ['light', 'dark'] },
      },
    },
  },
  {
    name: 'check',
    description:
      'Check files or folders of the project against the tokens and the component API. Returns findings with a fix each.',
    inputSchema: {
      type: 'object',
      properties: {
        files: { type: 'array', items: { type: 'string' } },
        rules: { type: 'array', items: { type: 'string' } },
      },
      required: ['files'],
    },
  },
  {
    name: 'plan',
    description:
      'A screen composition for a requirement: recipe, regions, components with roles, install commands, prompts.',
    inputSchema: {
      type: 'object',
      properties: { requirement: { type: 'string' } },
      required: ['requirement'],
    },
  },
  {
    name: 'grammar',
    description:
      'Caustic design grammar across six domains (boundary, spatial, sizing, typography, geometry, composition). Returns typed JSON by default, or markdown when format="markdown".',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          enum: ['boundary', 'spatial', 'sizing', 'typography', 'geometry', 'composition'],
          description: 'Optional domain to return; omit for the full grammar.',
        },
        format: {
          type: 'string',
          enum: ['json', 'markdown'],
          description: 'Output format: json (default) or markdown.',
        },
      },
    },
  },
];

type Resource = {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
};

export const RESOURCES: Resource[] = [
  {
    uri: 'caustic://grammar',
    name: 'Caustic Design Grammar (JSON)',
    description:
      'Typed generative design grammar across boundary, spatial, sizing, typography, geometry, and composition.',
    mimeType: 'application/json',
  },
  {
    uri: 'caustic://grammar.md',
    name: 'Caustic Design Grammar (Markdown)',
    description: 'Markdown reference for the Caustic design grammar.',
    mimeType: 'text/markdown',
  },
];

const text = (a: Args, key: string): string | undefined =>
  typeof a[key] === 'string' && a[key] !== '' ? a[key] : undefined;
const need = (a: Args, key: string): string =>
  text(a, key) ??
  ((): never => {
    throw new UsageError(`${key} is required`);
  })();
const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

/** Runs one tool and returns the data to send back. Throws UsageError or InputError for the caller to report. */
export async function callTool(
  catalog: Catalog,
  name: string,
  a: Args,
  cwd: string,
): Promise<unknown> {
  switch (name) {
    case 'list_components': {
      const category = text(a, 'category');
      const role = text(a, 'role');
      return Object.values(catalog.components)
        .filter(
          (c) =>
            (!category || c.category === category) &&
            (!role || c.roles.some((r) => r === role || r.startsWith(`${role}.`))),
        )
        .map((c) => ({
          id: c.id,
          name: c.name,
          category: c.category,
          roles: c.roles,
          intent: c.intent,
        }));
    }
    case 'find_components': {
      const role = text(a, 'role');
      return find(catalog, need(a, 'need'), {
        limit: typeof a.limit === 'number' && a.limit >= 1 ? Math.floor(a.limit) : 8,
        ...(role ? { role } : {}),
      });
    }
    case 'component_info': {
      const depth = text(a, 'depth') ?? 'api';
      const picked = DEPTHS.find((d): d is Depth => d === depth);
      if (!picked) throw new UsageError(`depth must be brief, api or full, got "${depth}"`);
      return showData(component(catalog, need(a, 'id')), picked);
    }
    case 'prompt': {
      const target = need(a, 'id');
      const source =
        a.source !== false && catalog.components[target]
          ? readComponentSource(target, cwd)
          : undefined;
      const prompt = promptFor(catalog, target, source ? { source } : {});
      if (!prompt) throw new UsageError(`unknown component or recipe "${target}"`);
      return {
        kind: prompt.kind,
        id: prompt.id,
        sourceIncluded: Boolean(source),
        prompt: prompt.text,
      };
    }
    case 'tokens': {
      const group = text(a, 'group');
      if (a.values === true) {
        const theme = text(a, 'theme');
        const picked = semanticTokens(catalog, group);
        const pick = (t: { light: unknown; dark: unknown }) =>
          theme === 'light'
            ? { light: t.light }
            : theme === 'dark'
              ? { dark: t.dark }
              : { light: t.light, dark: t.dark };
        return {
          name: catalog.semantic.name,
          version: catalog.semantic.version,
          tokens: Object.fromEntries(
            picked.map(([n, t]) => [n, { group: t.group, use: t.use, ...pick(t) }]),
          ),
        };
      }
      if (!group)
        return Object.fromEntries(
          Object.entries(catalog.tokens).map(([g, names]) => [
            g,
            g === 'font'
              ? { count: names.length, names, setup: fontSetupGuidance() }
              : { count: names.length, names },
          ]),
        );
      const names = catalog.tokens[group];
      if (!names)
        throw new UsageError(
          `unknown token group "${group}"; groups: ${Object.keys(catalog.tokens).join(', ')}`,
        );
      return group === 'font'
        ? { group, names, setup: fontSetupGuidance() }
        : { group, names };
    }
    case 'check': {
      const rules = strings(a.rules);
      const { findings, summary } = await runCheck(
        strings(a.files),
        { cwd, ...(rules.length ? { rules } : {}) },
        catalog,
      );
      return { summary, findings };
    }
    case 'plan':
      return planFor(catalog, need(a, 'requirement'));
    case 'grammar': {
      const grammar = readGrammarJson();
      const domain = text(a, 'domain');
      const format = text(a, 'format') ?? 'json';
      if (format !== 'json' && format !== 'markdown')
        throw new UsageError(`format must be json or markdown, got "${format}"`);
      if (domain) {
        const domains = Object.keys(grammar.domains);
        const section = grammar.domains[domain];
        if (!section)
          throw new UsageError(
            `unknown grammar domain "${domain}"; domains: ${domains.join(', ')}`,
            closest(domain, domains),
          );
        if (format === 'markdown') {
          const title = typeof section.title === 'string' ? section.title : domain;
          return {
            format: 'markdown',
            domain,
            text: grammarDomainMarkdown(readGrammarMarkdown(), title),
          };
        }
        return section;
      }
      if (format === 'markdown') return { format: 'markdown', text: readGrammarMarkdown() };
      return grammar;
    }
    default:
      throw new UsageError(`unknown tool "${name}"`);
  }
}

export function createServer(catalog: Catalog, cwd: string): Server {
  const server = new Server(
    { name: 'caustic', version: catalog.version },
    { capabilities: { tools: {}, resources: {} } },
  );
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
  server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
  server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
    const uri = req.params.uri;
    if (uri === 'caustic://grammar') {
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(readGrammarJson(), null, 2),
          },
        ],
      };
    }
    if (uri === 'caustic://grammar.md') {
      return {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: readGrammarMarkdown(),
          },
        ],
      };
    }
    throw new Error(`unknown resource "${uri}"`);
  });
  server.setRequestHandler(CallToolRequestSchema, async (req) => {
    try {
      const data = await callTool(catalog, req.params.name, req.params.arguments ?? {}, cwd);
      return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
    } catch (e) {
      if (e instanceof UsageError || e instanceof InputError) {
        const hint =
          e instanceof UsageError && e.suggestions.length
            ? ` Closest: ${e.suggestions.join(', ')}.`
            : '';
        return {
          isError: true,
          content: [{ type: 'text', text: `${e.message}.${hint}`.replace(/\.\.$/, '.') }],
        };
      }
      throw e;
    }
  });
  return server;
}

/** Starts serving on stdio. The process stays alive while stdin is open and exits when the client disconnects. */
export async function startMcp(catalog: Catalog, cwd: string): Promise<void> {
  const server = createServer(catalog, cwd);
  await server.connect(new StdioServerTransport());
}
