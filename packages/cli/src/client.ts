// `caustic init --client claude|agents|cursor`: writes a Caustic block into the file a coding agent reads first
// (CLAUDE.md, AGENTS.md or .cursor/rules/caustic.mdc). The block sits between two marker comments, so running the command
// again replaces only that block and never touches anything the user wrote outside it.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { AGENT_HEADER } from '@caustic/catalog';
import { UsageError } from './args.ts';
import { unifiedDiff } from './registry/rewrite.ts';

export const CLIENTS = ['claude', 'agents', 'cursor'] as const;
export type Client = (typeof CLIENTS)[number];

export const BEGIN = '<!-- caustic:begin (managed by `caustic init --client`; edit outside this block only) -->';
export const END = '<!-- caustic:end -->';

const FILES: Record<Client, string> = { claude: 'CLAUDE.md', agents: 'AGENTS.md', cursor: '.cursor/rules/caustic.mdc' };
const CURSOR_FRONT = '---\ndescription: Build UI with the Caustic component library\nalwaysApply: true\n---\n';
const DOCS = 'node_modules/@caustic/catalog/dist';

export function parseClient(value: string): Client {
  const hit = CLIENTS.find(c => c === value);
  if (!hit) throw new UsageError(`unknown client "${value}"; use one of ${CLIENTS.join(', ')}`, [...CLIENTS]);
  return hit;
}

/** The text between the markers (markers included). `llmsPath` is where the installed llms.txt lives, relative to the project. */
export function causticBlock(llmsPath: string = `${DOCS}/llms.txt`): string {
  const base = dirname(llmsPath);
  const header = AGENT_HEADER.map(l => l.replace(/\]\((guide|tokens|DESIGN)\.md/g, (_m, name: string) => `](${base}/${name}.md`));
  return [
    BEGIN,
    ...header,
    '',
    '### Commands',
    '',
    '- `caustic prompt <id|recipe>`: one prompt that installs a component or builds a screen, with the rules and the source.',
    '- `caustic info`: installed versions, catalog digest, tokens and skill. Run it first.',
    '- `caustic find "<need>"`: route a need in words to fitting components.',
    '- `caustic plan "<requirement>"`: a screen composition with components, install commands and prompts.',
    '- `caustic mcp`: the same lookups as a local MCP server on stdio (`npx caustic mcp`).',
    '- `caustic check <files>`: check code against the tokens and the component API.',
    '',
    `The full index is \`${llmsPath}\`; every component has its own file under \`${base}/components/\`.`,
    END,
  ].join('\n');
}

/** Replaces the marked block in `existing`, or appends it. Throws when the markers are damaged. */
export function applyBlock(existing: string | undefined, block: string, client: Client): string {
  if (existing === undefined || existing.trim() === '') return `${client === 'cursor' ? CURSOR_FRONT : ''}${block}\n`.replace(/^(---\n[\s\S]*?\n---\n)/, '$1\n');
  const b = existing.indexOf('<!-- caustic:begin');
  const e = existing.indexOf(END);
  if (b === -1 && e === -1) return `${existing.replace(/\s*$/, '')}\n\n${block}\n`;
  if (b === -1 || e === -1 || e < b) throw new UsageError('the caustic markers in the file are incomplete; fix or remove them, then run the command again');
  return `${existing.slice(0, b)}${block}${existing.slice(e + END.length)}`;
}

export type ClientResult = { client: Client; file: string; changed: boolean; created: boolean; diff: string };

/** Writes (or with `dryRun` only describes) the block for one client. Idempotent. */
export function writeClient(cwd: string, client: Client, opts: { dryRun?: boolean } = {}): ClientResult {
  const file = FILES[client];
  const abs = join(cwd, file);
  const existing = existsSync(abs) ? readFileSync(abs, 'utf8') : undefined;
  const installed = existsSync(join(cwd, DOCS, 'llms.txt'));
  const next = applyBlock(existing, causticBlock(installed ? `${DOCS}/llms.txt` : undefined), client);
  const diff = unifiedDiff(existing ?? '', next, existing === undefined ? '/dev/null' : file, file);
  const changed = existing !== next;
  if (changed && !opts.dryRun) {
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, next);
  }
  return { client, file, changed, created: existing === undefined, diff };
}
