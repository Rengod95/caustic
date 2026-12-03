// `caustic init --client claude|agents|cursor`: writes a Caustic block into the file a coding agent reads first
// (CLAUDE.md, AGENTS.md or .cursor/rules/caustic.mdc). The block sits between two marker comments, so running the command
// again replaces only that block and never touches anything the user wrote outside it. claude and cursor also get the
// `caustic mcp` server in their MCP config (.mcp.json, .cursor/mcp.json): only `mcpServers.caustic` is replaced there.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { AGENT_HEADER } from '@caustic-ui/catalog';
import { UsageError } from './args.ts';
import { unifiedDiff } from './registry/rewrite.ts';
import { run } from './run.ts';

const CLIENTS = ['claude', 'agents', 'cursor'] as const;
export type Client = (typeof CLIENTS)[number];

const BEGIN =
  '<!-- caustic:begin (managed by `caustic init --client`; edit outside this block only) -->';
export const END = '<!-- caustic:end -->';

const FILES: Record<Client, string> = {
  claude: 'CLAUDE.md',
  agents: 'AGENTS.md',
  cursor: '.cursor/rules/caustic.mdc',
};
const CURSOR_FRONT =
  '---\ndescription: Build UI with the Caustic component library\nalwaysApply: true\n---\n';
const DOCS = 'node_modules/@caustic-ui/catalog/dist';
/** The MCP SDK version @caustic-ui/cli declares as its optional peer (a test keeps the two equal). */
export const MCP_SDK_VERSION = '1.32.2';
/** The arguments that run `caustic mcp`. The MCP SDK is an optional peer of @caustic-ui/cli, so both packages are named, the SDK at the peer version. */
const MCP_ARGS = [
  '-y',
  '-p',
  '@caustic-ui/cli',
  '-p',
  `@modelcontextprotocol/sdk@${MCP_SDK_VERSION}`,
  'caustic',
  'mcp',
];
export const MCP_RUN: string = `npx ${MCP_ARGS.join(' ')}`;
/** The `caustic mcp` stdio server as an MCP config entry. */
const MCP_SERVER: { command: string; args: string[] } = { command: 'npx', args: MCP_ARGS };
/** Where a client reads its MCP servers. AGENTS.md has no standard MCP config, so `agents` gets none. */
const MCP_FILES: Partial<Record<Client, string>> = {
  claude: '.mcp.json',
  cursor: '.cursor/mcp.json',
};

export function parseClient(value: string): Client {
  const hit = CLIENTS.find((c) => c === value);
  if (!hit)
    throw new UsageError(`unknown client "${value}"; use one of ${CLIENTS.join(', ')}`, [
      ...CLIENTS,
    ]);
  return hit;
}

/**
 * `files`: the app has @caustic-ui/catalog, so the block links the bundled docs under node_modules.
 * `commands`: it does not, so the block names the CLI commands that print the same text instead of linking.
 */
export type BlockLinks = 'files' | 'commands';

/** The header with its links to the bundled docs and component files resolved for the chosen mode. */
function headerFor(links: BlockLinks): string[] {
  const header = AGENT_HEADER.map((l) => l.replace(/`caustic (?=[a-z])/g, '`npx @caustic-ui/cli '));
  if (links === 'files') {
    return header.map((l) =>
      l
        .replace(/\]\((guide|tokens|DESIGN)\.md/g, (_m, name: string) => `](${DOCS}/${name}.md`)
        .replace(/`components\/<id>\.md`/g, `\`${DOCS}/components/<id>.md\``)
        .replace(/`recipes\/<id>\.md`/g, `\`${DOCS}/recipes/<id>.md\``),
    );
  }
  return header.map((l) =>
    l
      .replace(
        /\[[^\]]*\]\((guide|tokens|DESIGN)\.md[^)]*\)/g,
        (_m, name: string) => `\`${run(`docs ${name.toLowerCase()}`)}\``,
      )
      .replace(/`components\/<id>\.md`/g, `\`${run('show <id> --depth full')}\``)
      .replace(/`recipes\/<id>\.md`/g, `\`${run('prompt <id>')}\``),
  );
}

/** The text between the markers (markers included). */
export function causticBlock(links: BlockLinks = 'files'): string {
  return [
    BEGIN,
    ...headerFor(links),
    '',
    '### Commands',
    '',
    `- \`${run('prompt <id|recipe>')}\`: one prompt that installs a component or builds a screen, with the rules and the source.`,
    `- \`${run('info')}\`: installed versions, catalog digest, tokens and skill. Run it first.`,
    `- \`${run('fonts [cdn|local|next|system]')}\`: configure Geist and SUIT Variable fonts for web, Next.js, Electron/offline, or system fallback.`,
    `- \`${run('find "<need>"')}\`: route a need in words to fitting components.`,
    `- \`${run('plan "<requirement>"')}\`: a screen composition with components, install commands and prompts.`,
    `- \`${MCP_RUN}\`: the same lookups as a local MCP server on stdio.`,
    `- \`${run('check <files>')}\`: check code against the tokens and the component API.`,
    `- \`${run('docs <guide|tokens|design|llms|llms-full>')}\`: a bundled doc as plain text.`,
    '',
    links === 'files'
      ? `The full index is \`${DOCS}/llms.txt\`; every component has its own file under \`${DOCS}/components/\`.`
      : `The full index is \`${run('docs llms')}\`; \`${run('show <id> --depth full')}\` prints one component.`,
    END,
  ].join('\n');
}

/** Replaces the marked block in `existing`, or appends it. Throws when the markers are damaged. */
export function applyBlock(existing: string | undefined, block: string, client: Client): string {
  if (existing === undefined || existing.trim() === '')
    return `${client === 'cursor' ? CURSOR_FRONT : ''}${block}\n`.replace(
      /^(---\n[\s\S]*?\n---\n)/,
      '$1\n',
    );
  const b = existing.indexOf('<!-- caustic:begin');
  const e = existing.indexOf(END);
  if (b === -1 && e === -1) return `${existing.replace(/\s*$/, '')}\n\n${block}\n`;
  if (b === -1 || e === -1 || e < b)
    throw new UsageError(
      'the caustic markers in the file are incomplete; fix or remove them, then run the command again',
    );
  return `${existing.slice(0, b)}${block}${existing.slice(e + END.length)}`;
}

/** One file a client write touches: its text before (undefined when it does not exist) and after. */
type Edit = { file: string; existing: string | undefined; next: string };
type FileChange = { file: string; changed: boolean; created: boolean; diff: string };
export type ClientResult = FileChange & { client: Client; mcp?: FileChange };

const readOptional = (abs: string): string | undefined =>
  existsSync(abs) ? readFileSync(abs, 'utf8') : undefined;

function describeEdit(e: Edit): FileChange {
  return {
    file: e.file,
    changed: e.existing !== e.next,
    created: e.existing === undefined,
    diff: unifiedDiff(
      e.existing ?? '',
      e.next,
      e.existing === undefined ? '/dev/null' : e.file,
      e.file,
    ),
  };
}

function saveEdit(cwd: string, e: Edit): void {
  if (e.existing === e.next) return;
  const abs = join(cwd, e.file);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, e.next);
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** The MCP config with `mcpServers.caustic` set; every other key and server is kept. Throws when the file is not a JSON object. */
function mergeMcpServer(existing: string | undefined, file: string): string {
  let root: Record<string, unknown> = {};
  if (existing !== undefined && existing.trim() !== '') {
    let parsed: unknown;
    try {
      parsed = JSON.parse(existing);
    } catch {
      throw new UsageError(
        `${file} is not valid JSON; it was left untouched. Fix or remove it, then run the command again`,
      );
    }
    if (!isRecord(parsed))
      throw new UsageError(`${file} must hold a JSON object; it was left untouched`);
    root = parsed;
  }
  const servers = root.mcpServers ?? {};
  if (!isRecord(servers))
    throw new UsageError(`mcpServers in ${file} must be a JSON object; it was left untouched`);
  return `${JSON.stringify({ ...root, mcpServers: { ...servers, caustic: MCP_SERVER } }, null, 2)}\n`;
}

function mcpEdit(cwd: string, file: string): Edit {
  const existing = readOptional(join(cwd, file));
  return { file, existing, next: mergeMcpServer(existing, file) };
}

/** Writes (or with `dryRun` only describes) the block for one client and, where the client has one, its MCP entry. Idempotent. */
export function writeClient(
  cwd: string,
  client: Client,
  opts: { dryRun?: boolean } = {},
): ClientResult {
  const file = FILES[client];
  const existing = readOptional(join(cwd, file));
  const installed = existsSync(join(cwd, DOCS, 'llms.txt'));
  const instruction: Edit = {
    file,
    existing,
    next: applyBlock(existing, causticBlock(installed ? 'files' : 'commands'), client),
  };
  // Both files are planned before either is written, so a damaged MCP file leaves the instruction file untouched too.
  const mcpFile = MCP_FILES[client];
  const mcp = mcpFile === undefined ? undefined : mcpEdit(cwd, mcpFile);
  if (!opts.dryRun) {
    saveEdit(cwd, instruction);
    if (mcp) saveEdit(cwd, mcp);
  }
  return { client, ...describeEdit(instruction), ...(mcp ? { mcp: describeEdit(mcp) } : {}) };
}
