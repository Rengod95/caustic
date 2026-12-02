import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import { MasonryGrid, MasonryItem } from './masonry-grid.tsx';

export const fixture: Fixture = defineFixture({
  id: 'masonry-grid',
  render: (props) => (
    <MasonryGrid {...props}>
      <MasonryItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Release notes</CardTitle>
              <CardDescription>
                Highlights from the latest runtime update, including improved cache invalidation and
                lower cold-start overhead across regional workers.
              </CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="text-body text-text-secondary">
              Deployments roll out incrementally with automatic rollback on elevated error rates.
            </p>
          </CardBody>
        </Card>
      </MasonryItem>
      <MasonryItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Uptime</CardTitle>
              <CardDescription>Last 30 days.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="font-ui text-stat tabular-nums text-text">99.98%</p>
          </CardBody>
        </Card>
      </MasonryItem>
      <MasonryItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Audit checklist</CardTitle>
              <CardDescription>
                Key verification steps required before promoting a staging build into production.
              </CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <ul className="flex flex-col gap-8 text-body text-text-secondary">
              <li>Confirm migration scripts are idempotent.</li>
              <li>Verify webhook signing keys rotated cleanly.</li>
              <li>Check alerting thresholds for peak traffic windows.</li>
            </ul>
          </CardBody>
        </Card>
      </MasonryItem>
      <MasonryItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Latency</CardTitle>
              <CardDescription>Global median response.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="font-ui text-stat tabular-nums text-text">22ms</p>
          </CardBody>
        </Card>
      </MasonryItem>
      <MasonryItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Team handbook</CardTitle>
              <CardDescription>
                Shared engineering conventions for incident response, code review pacing, and
                post-release verification across distributed groups.
              </CardDescription>
            </CardHeading>
          </CardHeader>
        </Card>
      </MasonryItem>
    </MasonryGrid>
  ),
  examples: {
    twoColumnCompact: () => (
      <MasonryGrid columns={2} gap="md">
        <MasonryItem>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Short summary</CardTitle>
                <CardDescription>Compact two-column gallery layout.</CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </MasonryItem>
        <MasonryItem>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Longer note</CardTitle>
                <CardDescription>
                  Variable-height items flow naturally down each column without leaving uneven blank
                  gaps beneath shorter neighbours.
                </CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </MasonryItem>
        <MasonryItem>
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Third card</CardTitle>
                <CardDescription>Packs directly beneath the shorter column.</CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </MasonryItem>
      </MasonryGrid>
    ),
  },
});
