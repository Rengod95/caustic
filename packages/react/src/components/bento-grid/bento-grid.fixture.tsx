import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import { BentoGrid, BentoItem } from './bento-grid.tsx';

export const fixture: Fixture = defineFixture({
  id: 'bento-grid',
  render: (props) => (
    <BentoGrid {...props}>
      <BentoItem colSpan={2}>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Throughput</CardTitle>
              <CardDescription>Sustained request rate across edge regions.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="font-ui text-stat tabular-nums text-text">48.2k/s</p>
          </CardBody>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Availability</CardTitle>
              <CardDescription>Rolling 30-day uptime.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="font-ui text-stat tabular-nums text-text">99.98%</p>
          </CardBody>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Median latency</CardTitle>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p className="font-ui text-stat tabular-nums text-text">24ms</p>
          </CardBody>
        </Card>
      </BentoItem>
      <BentoItem colSpan={2}>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Recent releases</CardTitle>
              <CardDescription>
                Automated rollout checks across staging and production.
              </CardDescription>
            </CardHeading>
          </CardHeader>
        </Card>
      </BentoItem>
    </BentoGrid>
  ),
  examples: {
    modes: () => (
      <div className="flex w-full flex-col gap-32">
        <BentoGrid variant="tray" columns={3}>
          <BentoItem colSpan={2}>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Tray mode</CardTitle>
                  <CardDescription>
                    Sunken outer shell with locked 4px gap between inner matte tiles.
                  </CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </BentoItem>
          <BentoItem>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Tight seam</CardTitle>
                  <CardDescription>Concentric shell framing.</CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </BentoItem>
        </BentoGrid>
        <BentoGrid variant="standalone" columns={3} gap="lg">
          <BentoItem>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Standalone tile</CardTitle>
                  <CardDescription>Direct grid spacing on the page canvas.</CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </BentoItem>
          <BentoItem colSpan={2}>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Wide feature tile</CardTitle>
                  <CardDescription>
                    Spans two columns on desktop and stacks cleanly below 720px.
                  </CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </BentoItem>
        </BentoGrid>
      </div>
    ),
  },
});
