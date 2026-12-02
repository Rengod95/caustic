// Serves generated catalog markdown (/llms.txt, /llms-full.txt, /guide.md, /tokens.md, /DESIGN.md, /grammar.md,
// /components|roles|recipes/<id>.md) plus Foundation specs (/foundation/<slug>.md), /principles.md and /design-language.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { buildFoundationMarkdownMap } from './foundation-markdown.ts';

const FILES =
  /^\/(llms\.txt|llms-full\.txt|guide\.md|tokens\.md|DESIGN\.md|grammar\.md|principles\.md|design-language\.md|foundation\/[\w.-]+\.md|(?:components|roles|recipes)\/[\w.-]+\.md)$/;
const FOLDER = /^\/((?:components|roles|recipes|foundation)\/[\w.-]+)$/;

const LLMS_FOUNDATION_APPENDIX = [
  '',
  '## Foundations & governance',
  '',
  '- [Design grammar](grammar.md): typed boundary, spatial, sizing, typography, geometry and composition rules.',
  '- [Design language](design-language.md): Design Grammar v2 architectural overview and token contract.',
  '- [Principles](principles.md): component selection, composition grammar and review principles.',
  '- Foundations: [color](foundation/color.md), [semantic](foundation/semantic.md), [contrast](foundation/contrast.md), [typography](foundation/typography.md), [space](foundation/space.md), [radius](foundation/radius.md), [sizes](foundation/sizes.md), [elevation](foundation/elevation.md), [surfaces](foundation/surfaces.md), [motion](foundation/motion.md), [icons](foundation/icons.md).',
  '',
].join('\n');

export function catalogMarkdown(distDir: string, repoRoot?: string): Plugin {
  const root = repoRoot ?? resolve(distDir, '../../..');
  let extraFiles = buildFoundationMarkdownMap(root);

  const read = (path: string): string | undefined => {
    const extra = extraFiles.get(path);
    if (extra !== undefined) return extra;
    const file = join(distDir, path);
    if (!existsSync(file)) return undefined;
    const body = readFileSync(file, 'utf8');
    if (path === 'llms.txt' && !body.includes('## Foundations & governance')) {
      return `${body.trimEnd()}\n${LLMS_FOUNDATION_APPENDIX}`;
    }
    return body;
  };

  return {
    name: 'caustic-catalog-markdown',
    buildStart() {
      extraFiles = buildFoundationMarkdownMap(root);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? '/').split('?')[0] ?? '/';
        const wantsMarkdown = /text\/markdown/.test(req.headers.accept ?? '');
        let path: string | undefined;
        if (FILES.test(url)) path = url.slice(1);
        else if (wantsMarkdown && FOLDER.test(url)) path = `${url.slice(1)}.md`;
        else if (wantsMarkdown && url === '/') path = 'llms.txt';
        const body = path ? read(path) : undefined;
        if (path === undefined || body === undefined) return next();
        res.setHeader(
          'Content-Type',
          extname(path) === '.md' || wantsMarkdown
            ? 'text/markdown; charset=utf-8'
            : 'text/plain; charset=utf-8',
        );
        res.setHeader('Vary', 'Accept');
        res.end(body);
      });
    },
    generateBundle() {
      const emit = (path: string) => {
        const source = read(path);
        if (source !== undefined) this.emitFile({ type: 'asset', fileName: path, source });
      };
      for (const f of ['llms.txt', 'llms-full.txt', 'guide.md', 'tokens.md', 'DESIGN.md', 'grammar.md']) {
        emit(f);
      }
      for (const f of extraFiles.keys()) {
        emit(f);
      }
      for (const dir of ['components', 'roles', 'recipes']) {
        const full = join(distDir, dir);
        if (existsSync(full)) {
          for (const f of readdirSync(full).filter((n) => n.endsWith('.md'))) emit(`${dir}/${f}`);
        }
      }
    },
  };
}
