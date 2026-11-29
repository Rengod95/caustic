import foundationSource from '../../../../FOUNDATION.md?raw';
import {
  Badge,
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  SectionHeader,
} from '@caustic-ui/react';
import { componentGroups, componentIds, foundationPages } from '../data.ts';
import { hrefFor } from '../router.ts';
import { Page, PageHeader, Section } from '../ui.tsx';
import type { JSX } from 'react';

const grid =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*260)),1fr))] gap-14';

/** The numbered rules under "Policy" in FOUNDATION.md, so the home page and the Design language page share one text. */
function parsePolicies(source: string): { title: string; rule: string }[] {
  const start = source.indexOf('\n## Policy');
  if (start === -1) return [];
  const rest = source
    .slice(start + 1)
    .split('\n')
    .slice(1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  const lines = end === -1 ? rest : rest.slice(0, end);
  return lines.flatMap((line) => {
    const m = /^\d+\.\s+\*\*(.+?)\.?\*\*\s*(.*)$/.exec(line);
    // A sentence that points at another part of that document ("the table above") does not read on its own here.
    const rule = (m?.[2] ?? '')
      .replace(/`/g, '')
      .split(/(?<=\.)\s+/)
      .filter((sentence) => !/\babove\b/.test(sentence))
      .join(' ');
    return m ? [{ title: (m[1] ?? '').replace(/`/g, ''), rule }] : [];
  });
}
const policies = parsePolicies(foundationSource);

/** One headline number with its label. */
function Stat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <Card>
      <CardBody>
        <span className="text-small text-text-secondary">{label}</span>
        <span className="flex items-baseline gap-6 text-stat tabular-nums text-text">
          {value}
          {unit ? <small className="text-body font-medium text-text-tertiary">{unit}</small> : null}
        </span>
      </CardBody>
    </Card>
  );
}

export function Home(): JSX.Element {
  return (
    <Page>
      <PageHeader
        eyebrow={<Badge>React, Tailwind 4, Radix</Badge>}
        title="Caustic"
        lead="A component library with one small design language: solid surfaces, emphasis carried by ink, and color only through tokens. People and coding agents build with it. Every component here is documented from its catalog entry: intent, props, anatomy, keyboard and a live specimen."
      />

      <div className={grid}>
        <Stat label="Components" value={String(componentIds.length)} />
        <Stat label="Policies" value={String(policies.length)} />
        <Stat label="Foundation pages" value={String(foundationPages.length)} />
      </div>

      <Section id="what" title="What it is" description="Three layers, each with one job.">
        <div className={grid}>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>One source of values</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardBody>
              <CardDescription>
                Color primitives, semantic roles per theme, type, space, radius, elevation and
                motion are generated once and read as Tailwind utilities. Components never use
                literal colors.
              </CardDescription>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>One catalog entry per component</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardBody>
              <CardDescription>
                Props, events, slots and defaults are read from the source. Intent, guidance and
                keyboard notes are written once beside them. The docs on every page below come from
                the entry.
              </CardDescription>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>A check against the code</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardBody>
              <CardDescription>
                catalog:check fails when a note names a prop, event or variant axis that the code no
                longer has, so the docs cannot drift behind the code.
              </CardDescription>
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section
        id="principles"
        title="Policies"
        description={
          <>
            The rules the design language follows. The rules for building components are in{' '}
            <a href={hrefFor.principles} className="text-text underline underline-offset-2">
              Principles
            </a>
            , and the values are in{' '}
            <a href={hrefFor.designLanguage} className="text-text underline underline-offset-2">
              Design language
            </a>
            .
          </>
        }
      >
        <div className={grid}>
          {policies.map((p) => (
            <Card key={p.title} size="sm">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardBody>
                <CardDescription>{p.rule}</CardDescription>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="browse" title="Browse" description="Components grouped by category.">
        <div className={grid}>
          <Card size="sm">
            <SectionHeader
              size="sm"
              title="Foundation"
              description={`${foundationPages.length} pages`}
            />
            <CardBody>
              <ul className="m-0 grid list-none gap-2 p-0">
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
            </CardBody>
          </Card>
          {componentGroups.map((g) => (
            <Card key={g.title} size="sm">
              <SectionHeader
                size="sm"
                title={g.title}
                description={`${g.items.length} components`}
              />
              <CardBody>
                <ul className="m-0 flex list-none flex-wrap gap-x-12 gap-y-2 p-0">
                  {g.items.slice(0, 12).map((s) => (
                    <li key={s.id}>
                      <a
                        href={hrefFor.component(s.id)}
                        className="font-ui text-body text-text-secondary hover:text-text"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                  {g.items.length > 12 ? (
                    <li className="font-ui text-body text-text-tertiary">
                      +{g.items.length - 12} more
                    </li>
                  ) : null}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  );
}
