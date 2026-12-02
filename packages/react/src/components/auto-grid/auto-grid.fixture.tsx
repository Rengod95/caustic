import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import { AutoGrid, type AutoGridProps } from './auto-grid.tsx';

type Props = Partial<AutoGridProps>;

const ITEMS = [
  { title: 'API gateway', summary: 'Route requests with rate limits and header normalization.' },
  { title: 'Job queue', summary: 'Schedule retries and backoff policies for background workers.' },
  { title: 'Audit trail', summary: 'Inspect immutable event logs across workspace members.' },
  { title: 'Webhook sink', summary: 'Verify payloads and inspect recent delivery latencies.' },
];

export const fixture: Fixture = defineFixture({
  id: 'auto-grid',
  render: (props: Props) => (
    <AutoGrid minItemWidth="sm" gap="lg" {...props}>
      {ITEMS.map((item) => (
        <Card key={item.title} size="sm">
          <CardHeader>
            <CardHeading>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.summary}</CardDescription>
            </CardHeading>
          </CardHeader>
        </Card>
      ))}
    </AutoGrid>
  ),
  examples: {
    modes: () => (
      <div className="grid w-full gap-24">
        <AutoGrid minItemWidth="xs" mode="fill" gap="md">
          {ITEMS.slice(0, 2).map((item) => (
            <Card key={item.title} size="sm">
              <CardHeader>
                <CardHeading>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeading>
              </CardHeader>
              <CardBody>
                <p className="text-small text-text-secondary">
                  Auto-fill keeps track width steady.
                </p>
              </CardBody>
            </Card>
          ))}
        </AutoGrid>
        <AutoGrid minItemWidth="xs" mode="fit" gap="md">
          {ITEMS.slice(0, 2).map((item) => (
            <Card key={item.title} size="sm">
              <CardHeader>
                <CardHeading>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeading>
              </CardHeader>
              <CardBody>
                <p className="text-small text-text-secondary">
                  Auto-fit expands sparse rows across the container.
                </p>
              </CardBody>
            </Card>
          ))}
        </AutoGrid>
      </div>
    ),
    widths: () => (
      <AutoGrid minItemWidth="lg" gap="xl" align="start">
        {ITEMS.slice(0, 3).map((item) => (
          <Card key={item.title} size="sm">
            <CardHeader>
              <CardHeading>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.summary}</CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        ))}
      </AutoGrid>
    ),
  },
});
