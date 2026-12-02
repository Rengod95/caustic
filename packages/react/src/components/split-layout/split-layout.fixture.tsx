import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import {
  SplitLayout,
  SplitLayoutPrimary,
  SplitLayoutSecondary,
  type SplitLayoutProps,
} from './split-layout.tsx';

type Props = Partial<SplitLayoutProps>;

export const fixture: Fixture = defineFixture({
  id: 'split-layout',
  render: (props: Props) => (
    <SplitLayout ratio="main-aside" stackBelow="sm" {...props}>
      <SplitLayoutPrimary>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Primary region</CardTitle>
              <CardDescription>
                Main working content expands to fill the wider track.
              </CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p>Forms, tables, or prose sit in the primary track with unconstrained width.</p>
          </CardBody>
        </Card>
      </SplitLayoutPrimary>
      <SplitLayoutSecondary>
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Summary aside</CardTitle>
              <CardDescription>Supporting metadata or preview column.</CardDescription>
            </CardHeading>
          </CardHeader>
          <CardBody>
            <p>Optionally sticks below the shell header while the primary column scrolls.</p>
          </CardBody>
        </Card>
      </SplitLayoutSecondary>
    </SplitLayout>
  ),
  examples: {
    ratios: () => (
      <div className="grid w-full gap-24">
        <SplitLayout ratio="equal" stackBelow="sm">
          <SplitLayoutPrimary>
            <Card size="sm">
              <CardTitle>Equal start</CardTitle>
            </Card>
          </SplitLayoutPrimary>
          <SplitLayoutSecondary>
            <Card size="sm">
              <CardTitle>Equal end</CardTitle>
            </Card>
          </SplitLayoutSecondary>
        </SplitLayout>
        <SplitLayout ratio="rail-main" stackBelow="sm" sticky="start">
          <SplitLayoutPrimary>
            <Card size="sm">
              <CardTitle>Navigation rail</CardTitle>
            </Card>
          </SplitLayoutPrimary>
          <SplitLayoutSecondary>
            <Card size="sm">
              <CardTitle>Main content</CardTitle>
            </Card>
          </SplitLayoutSecondary>
        </SplitLayout>
        <SplitLayout ratio="main-toc" stackBelow="sm" sticky="end">
          <SplitLayoutPrimary>
            <Card size="sm">
              <CardTitle>Article body</CardTitle>
            </Card>
          </SplitLayoutPrimary>
          <SplitLayoutSecondary>
            <Card size="sm">
              <CardTitle>On this page</CardTitle>
            </Card>
          </SplitLayoutSecondary>
        </SplitLayout>
      </div>
    ),
  },
});
