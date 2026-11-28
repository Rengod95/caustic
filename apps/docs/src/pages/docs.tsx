import type { MouseEvent, ReactNode, JSX } from 'react';
import principlesSource from '../../../../PRINCIPLES.md?raw';
import foundationSource from '../../../../FOUNDATION.md?raw';
import readmeSource from '../../../../README.md?raw';
import changelogSource from '../../../../CHANGELOG.md?raw';
import registryIndex from '../../public/registry/index.json';
import { foundationPages } from '../data.ts';
import { Markdown, slugify, splitSections } from '../markdown.tsx';
import { hrefFor } from '../router.ts';
import { Mono, Page, PageHeader, Section } from '../ui.tsx';

// Guide pages. Each one renders a markdown file from the repository root, so the text has one source.

/** The first `# ` heading and the first paragraph under it, split from the rest of a document. */
function splitIntro(source: string): { title: string; lead: string; rest: string } {
  const lines = source.split('\n');
  const title = (lines[0] ?? '').replace(/^# /, '');
  const rest = lines.slice(1).join('\n').replace(/^\s+/, '');
  const end = rest.search(/\n\s*\n/);
  return {
    title,
    lead: end === -1 ? rest : rest.slice(0, end),
    rest: end === -1 ? '' : rest.slice(end).replace(/^\s+/, ''),
  };
}

const stripInline = (text: string) => text.replace(/`/g, '').replace(/\*\*/g, '');

function jump(slug: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth' });
  };
}

/** A wrapped list of links to the `## ` sections of the page below it. */
function Contents({ titles }: { titles: string[] }) {
  return (
    <nav aria-label="On this page" className="grid gap-8">
      <span className="font-ui text-small font-medium text-text-tertiary">On this page</span>
      <ul className="m-0 flex list-none flex-wrap gap-x-16 gap-y-4 p-0">
        {titles.map((t) => (
          <li key={t}>
            <a
              href={`#${slugify(t)}`}
              onClick={jump(slugify(t))}
              className="font-ui text-body text-text-secondary hover:text-text"
            >
              {stripInline(t)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MarkdownPage({
  source,
  title,
  eyebrow,
  children,
}: {
  source: string;
  title: string;
  eyebrow?: ReactNode;
  children?: ReactNode;
}) {
  const doc = splitIntro(source);
  const titles = splitSections(doc.rest)
    .map((s) => s.title)
    .filter(Boolean);
  return (
    <Page>
      <PageHeader eyebrow={eyebrow} title={title} lead={<Markdown source={doc.lead} inline />} />
      {children}
      {titles.length > 1 ? <Contents titles={titles} /> : null}
      <Markdown source={doc.rest} />
    </Page>
  );
}

export function PrinciplesPage(): JSX.Element {
  return <MarkdownPage source={principlesSource} title="Principles" />;
}

export function DesignLanguagePage(): JSX.Element {
  return (
    <MarkdownPage source={foundationSource} title="Design language">
      <Section
        id="specimens"
        title="Live specimens"
        description="The same values, drawn from the generated tokens."
      >
        <ul className="m-0 flex list-none flex-wrap gap-x-16 gap-y-4 p-0">
          {foundationPages.map((p) => (
            <li key={p.slug}>
              <a
                href={hrefFor.foundation(p.slug)}
                className="font-ui text-body text-text-secondary hover:text-text"
              >
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </MarkdownPage>
  );
}

const installSections = new Set([
  'Requirements',
  'Install from npm',
  'Install with the registry',
  'Set up your coding agent',
]);

const kindLabels: Record<string, string> = {
  component: 'components',
  recipe: 'screen recipes',
  lib: 'shared helpers',
  tokens: 'style and token files',
};
const kindCounts: Record<string, number> = {};
for (const item of registryIndex.items) kindCounts[item.kind] = (kindCounts[item.kind] ?? 0) + 1;

export function InstallPage(): JSX.Element {
  const doc = splitIntro(readmeSource);
  const sections = splitSections(doc.rest).filter((s) => installSections.has(s.title));
  return (
    <Page>
      <PageHeader title="Install" lead={<Markdown source={doc.lead} inline />} />
      <Contents titles={sections.map((s) => s.title)} />
      {sections.map((s) => (
        <Markdown key={s.title} source={s.body} />
      ))}
      <Section id="registry-contents" title="What the registry holds">
        <p className="m-0 max-w-[72ch] font-ui text-body text-text-secondary">
          Registry version <Mono>{registryIndex.version}</Mono>:{' '}
          {Object.entries(kindCounts)
            .map(([kind, n]) => `${n} ${kindLabels[kind] ?? kind}`)
            .join(', ')}
          . Adding an item also adds the items it depends on.
        </p>
      </Section>
    </Page>
  );
}

export function ChangelogPage(): JSX.Element {
  return <MarkdownPage source={changelogSource} title="Changelog" />;
}
