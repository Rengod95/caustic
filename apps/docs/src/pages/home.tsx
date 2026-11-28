import { Badge, Card, CardBody, CardDescription, CardHeader, CardHeading, CardTitle, SectionHeader } from '@caustic/react';
import { componentGroups, componentIds, foundationPages, gatedCount, policies } from '../data.ts';
import { hrefFor } from '../router.ts';
import { Page, PageHeader, Section } from '../ui.tsx';

const grid = 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*260)),1fr))] gap-14';

/** One headline number with its label. */
function Stat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <Card>
      <CardBody>
        <span className="text-small text-text-secondary">{label}</span>
        <span className="flex items-baseline gap-6 text-stat tabular-nums text-text">{value}{unit ? <small className="text-body font-medium text-text-tertiary">{unit}</small> : null}</span>
      </CardBody>
    </Card>
  );
}

export function Home() {
  return (
    <Page>
      <PageHeader
        eyebrow={<Badge>Agent-first</Badge>}
        title="Caustic"
        lead="A design system for builders where the agent works next to you. Floating layers are solid, light means agent, ink comes first and the accent appears once. Every component here is spec-first: a contract, a gate and a live specimen."
      />

      <div className={grid}>
        <Stat label="Components" value={String(componentIds.length)} />
        <Stat label="Gated" value={String(gatedCount)} unit={`of ${componentIds.length}`} />
        <Stat label="Principles" value={String(Object.keys(policies).length)} />
        <Stat label="Foundation pages" value={String(foundationPages.length)} />
      </div>

      <Section id="what" title="What it is" description="Three layers, each with one job.">
        <div className={grid}>
          <Card>
            <CardHeader><CardHeading><CardTitle>One source of values</CardTitle></CardHeading></CardHeader>
            <CardBody><CardDescription>Color ramps, semantic roles per theme, type, space, radius, elevation and motion are generated once and read as Tailwind utilities. Components never use literal colors.</CardDescription></CardBody>
          </Card>
          <Card>
            <CardHeader><CardHeading><CardTitle>Contracts as data</CardTitle></CardHeading></CardHeader>
            <CardBody><CardDescription>Each component has a zod spec: slots, variants, props, states, expected styles, keyboard map and scenarios. The docs on every page below are generated from it.</CardDescription></CardBody>
          </Card>
          <Card>
            <CardHeader><CardHeading><CardTitle>A gate before approval</CardTitle></CardHeading></CardHeader>
            <CardBody><CardDescription>Rendered styles, behavior, accessibility and the approved specimens are checked in Chromium. A passing component is locked by its spec hash.</CardDescription></CardBody>
          </Card>
        </div>
      </Section>

      <Section id="principles" title="Principles" description="Nine policies the gateway enforces. Components cite the ones that apply to them.">
        <div className={grid}>
          {Object.entries(policies).map(([id, p]) => (
            <Card key={id} size="sm">
              <CardHeader headerAlign="center"><Badge radius="xs">{id}</Badge><CardTitle>{p.title}</CardTitle></CardHeader>
              <CardBody><CardDescription>{p.rule}</CardDescription></CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="browse" title="Browse" description="Components grouped like the specimen site.">
        <div className={grid}>
          <Card size="sm">
            <SectionHeader size="sm" title="Foundation" description={`${foundationPages.length} pages`} />
            <CardBody>
              <ul className="m-0 grid list-none gap-2 p-0">
                {foundationPages.map(p => <li key={p.slug}><a href={hrefFor.foundation(p.slug)} className="font-ui text-body text-text-secondary hover:text-text">{p.title}</a></li>)}
              </ul>
            </CardBody>
          </Card>
          {componentGroups.map(g => (
            <Card key={g.title} size="sm">
              <SectionHeader size="sm" title={g.title} description={`${g.items.length} components`} />
              <CardBody>
                <ul className="m-0 flex list-none flex-wrap gap-x-12 gap-y-2 p-0">
                  {g.items.slice(0, 12).map(s => <li key={s.id}><a href={hrefFor.component(s.id)} className="font-ui text-body text-text-secondary hover:text-text">{s.name}</a></li>)}
                  {g.items.length > 12 ? <li className="font-ui text-body text-text-tertiary">+{g.items.length - 12} more</li> : null}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  );
}
