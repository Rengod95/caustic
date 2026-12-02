import { useMemo, type JSX } from 'react';
import { Marked, type Tokens } from 'marked';
import { hrefFor } from './router.ts';

// Renders the repository's own markdown files, so each document has one source. The sources are trusted files in this
// repository (imported with ?raw), so the HTML that marked produces is inserted as is.

/** Where a relative link inside the markdown files points in the docs app. Anything else is shown as plain code text. */
const internal: Record<string, string> = {
  'README.md': hrefFor.install,
  'PRINCIPLES.md': hrefFor.principles,
  'docs/PRINCIPLES.md': hrefFor.principles,
  'FOUNDATION.md': hrefFor.designLanguage,
  'docs/FOUNDATION.md': hrefFor.designLanguage,
  'CHANGELOG.md': hrefFor.changelog,
};

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth, text }: Tokens.Heading) {
      const slug = slugify(text);
      return `<h${depth} id="${slug}" data-section="${slug}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const inner = this.parser.parseInline(tokens);
      if (/^(https?:|mailto:)/.test(href))
        return `<a href="${href}"${title ? ` title="${title}"` : ''} rel="noreferrer">${inner}</a>`;
      const target = internal[href.split('#')[0] ?? ''];
      if (target) return `<a href="${target}">${inner}</a>`;
      return inner;
    },
    table(token: Tokens.Table) {
      const head = token.header
        .map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`)
        .join('');
      const body = token.rows
        .map(
          (r) =>
            `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`,
        )
        .join('');
      return `<div class="md-table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
    },
  },
});

function renderMarkdown(source: string, inline = false): string {
  return inline
    ? marked.parseInline(source, { async: false })
    : marked.parse(source, { async: false });
}

/** The `## ` sections of a document: the text before the first one, then each section with its heading line. */
export function splitSections(source: string): { title: string; body: string }[] {
  const out: { title: string; body: string }[] = [];
  let current: { title: string; lines: string[] } = { title: '', lines: [] };
  let fenced = false;
  for (const line of source.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced;
    const h = !fenced ? /^## (.+)$/.exec(line) : null;
    if (h?.[1]) {
      out.push({ title: current.title, body: current.lines.join('\n') });
      current = { title: h[1], lines: [line] };
    } else current.lines.push(line);
  }
  out.push({ title: current.title, body: current.lines.join('\n') });
  return out;
}

export function Markdown({
  source,
  inline = false,
}: {
  source: string;
  inline?: boolean;
}): JSX.Element {
  const html = useMemo(() => renderMarkdown(source, inline), [source, inline]);
  if (inline) return <span className="md-inline" dangerouslySetInnerHTML={{ __html: html }} />;
  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />;
}
