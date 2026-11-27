import { FileUp } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Card, CardDescription, CardHeader, CardHeading, CardTitle } from '../card/card.tsx';
import { AddCard, type AddCardProps } from './add-card.tsx';

const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*200)),1fr))] items-stretch gap-14';

const tiles = [
  { id: 'size', title: 'Size', values: 'sm, md, lg' },
  { id: 'tone', title: 'Tone', values: 'neutral, success, warning' },
];

export default defineFixture({
  id: 'add-card',
  frame: children => <div className="w-240 bg-surface">{children}</div>,
  render: props => <AddCard {...(props as AddCardProps)}>Add axis</AddCard>,
  examples: {
    'add-card': () => (
      <div className="grid w-full gap-14">
        <div className={grid}>
          {tiles.map(t => (
            <Card key={t.id} variant="outline">
              <CardHeader><CardHeading><CardTitle>{t.title}</CardTitle><CardDescription>{t.values}</CardDescription></CardHeading></CardHeader>
            </Card>
          ))}
          <AddCard>Add axis</AddCard>
        </div>
        <div className={grid}>
          <AddCard icon={<FileUp />}>Import file</AddCard>
          <AddCard tone="info">Add provider</AddCard>
          <AddCard disabled>Add seat</AddCard>
        </div>
      </div>
    ),
  },
});
