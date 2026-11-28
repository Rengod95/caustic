// Rewrites the imports of a registry file for the app it is copied into. The registry stores sources with relative imports
// that follow the registry layout (components/button/button.tsx imports ../../lib/cn.ts). In the app:
//  - ".ts" and ".tsx" endings are dropped (apps do not enable allowImportingTsExtensions);
//  - imports inside the same folder stay relative;
//  - imports into another folder become `<alias>/<registry path>` when the app has an alias, or a relative path without it.
import { posix } from 'node:path';

const IMPORT = /(\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.{1,2}\/[^'"\n]*)\2/g;

const dropExtension = (p: string) => p.replace(/\.(tsx?|mts|cts)$/, '');

export function rewriteImports(text: string, registryPath: string, alias: string): string {
  const from = posix.dirname(registryPath);
  return text.replace(IMPORT, (_all, lead: string, quote: string, spec: string) => {
    const target = posix.normalize(posix.join(from, spec));
    const bare = dropExtension(target);
    let next: string;
    if (posix.dirname(target) === from) next = spec.startsWith('./') ? `./${posix.basename(bare)}` : posix.relative(from, bare);
    else if (alias) next = `${alias.replace(/\/$/, '')}/${bare}`;
    else {
      const rel = posix.relative(from, bare);
      next = rel.startsWith('.') ? rel : `./${rel}`;
    }
    return `${lead}${quote}${next}${quote}`;
  });
}

/** Line diff in unified format (3 lines of context), or '' when the texts are equal. */
export function unifiedDiff(a: string, b: string, labelA: string, labelB: string): string {
  if (a === b) return '';
  const x = a.split('\n');
  const y = b.split('\n');
  const n = x.length;
  const m = y.length;
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) lcs[i]![j] = x[i] === y[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
  type Op = { t: ' ' | '-' | '+'; s: string; i: number; j: number };
  const ops: Op[] = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) { ops.push({ t: ' ', s: x[i]!, i, j }); i++; j++; }
    else if (i < n && (j === m || lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) { ops.push({ t: '-', s: x[i]!, i, j }); i++; }
    else { ops.push({ t: '+', s: y[j]!, i, j }); j++; }
  }
  const keep = new Array<boolean>(ops.length).fill(false);
  ops.forEach((op, k) => { if (op.t !== ' ') for (let d = -3; d <= 3; d++) if (k + d >= 0 && k + d < ops.length) keep[k + d] = true; });
  const out = [`--- ${labelA}`, `+++ ${labelB}`];
  for (let k = 0; k < ops.length; k++) {
    if (!keep[k]) continue;
    let end = k;
    while (end + 1 < ops.length && keep[end + 1]) end++;
    const hunk = ops.slice(k, end + 1);
    const first = hunk[0]!;
    out.push(`@@ -${first.i + 1},${hunk.filter(o => o.t !== '+').length} +${first.j + 1},${hunk.filter(o => o.t !== '-').length} @@`);
    for (const o of hunk) out.push(`${o.t}${o.s}`);
    k = end;
  }
  return out.join('\n');
}
