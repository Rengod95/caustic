import { DotOrb } from '../../icons/dot-orb.tsx';
import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/index.ts';
import { CardFooter, CardMeta, CardSpacer } from '../card/index.ts';
import { CardStat, type CardStatProps } from './card-stat.tsx';

const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*260)),1fr))] items-start gap-14';

export default defineFixture({
  id: 'card-stat',
  frame: children => <div className="w-320 max-w-full bg-bg p-16">{children}</div>,
  render: props => {
    const p = props as Partial<CardStatProps>;
    return (
      <CardStat
        label="Published views" value="48,210" delta="12.4%" deltaNote="vs last week"
        trend={[6, 8, 7, 12, 11, 16, 14, 20, 19, 25, 27]} trendLabel="Views trend, rising" unit="of 96" {...p}
      />
    );
  },
  examples: {
    'stat-card': () => (
      <div className={grid}>
        <CardStat
          label="Published views" value="48,210" delta="12.4%" deltaNote="vs last week"
          trend={[6, 8, 7, 12, 11, 16, 14, 20, 19, 25, 27]} trendLabel="Views trend, rising"
        />
        <CardStat label="Contrast issues" value="0" unit="of 96" delta="3 fixed" deltaDirection="down" deltaNote="today" />
        <CardStat
          label={<><span className="inline-flex h-18 items-center"><DotOrb state="working" tone="ink" kind="progress" size={12} /></span>Agent rounds</>}
          value="3,912" tone="danger" delta="18%" deltaNote="over budget pace"
        >
          <CardFooter footer="divided">
            <CardMeta>Limit 5,000</CardMeta>
            <CardSpacer />
            <Button variant="ghost" size="xs">Set limit</Button>
          </CardFooter>
        </CardStat>
      </div>
    ),
  },
});
