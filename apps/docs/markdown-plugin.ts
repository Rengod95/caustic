// Serves the generated markdown of @caustic-ui/catalog from the root of the site: /llms.txt, /llms-full.txt, /guide.md, /tokens.md,
// /DESIGN.md and /components|roles|recipes/<id>.md. In the dev server a request that asks for `Accept: text/markdown` on
// /components/<id>, /roles/<role> or /recipes/<id> (no extension) gets the markdown, and so does `/`, which answers with llms.txt.
// The static build copies the same files next to the page, where only the plain .md URLs exist.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import type { Plugin } from 'vite';

const FILES =
  /^\/(llms\.txt|llms-full\.txt|guide\.md|tokens\.md|DESIGN\.md|(?:components|roles|recipes)\/[\w.-]+\.md)$/;
const FOLDER = /^\/((?:components|roles|recipes)\/[\w.-]+)$/;

export function catalogMarkdown(distDir: string): Plugin {
  const read = (path: string) => {
    const file = join(distDir, path);
    return existsSync(file) ? readFileSync(file, 'utf8') : undefined;
  };
  return {
    name: 'caustic-catalog-markdown',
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
      for (const f of ['llms.txt', 'llms-full.txt', 'guide.md', 'tokens.md', 'DESIGN.md']) emit(f);
      for (const dir of ['components', 'roles', 'recipes']) {
        const full = join(distDir, dir);
        if (existsSync(full))
          for (const f of readdirSync(full).filter((n) => n.endsWith('.md'))) emit(`${dir}/${f}`);
      }
    },
  };
}
