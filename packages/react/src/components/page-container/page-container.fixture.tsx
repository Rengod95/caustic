import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import { PageContainer } from './page-container.tsx';

export const fixture: Fixture = defineFixture({
  id: 'page-container',
  render: (props) => (
    <PageContainer {...props}>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Centered page measure with responsive gutters and band rhythm.
            </CardDescription>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p>Content flows vertically using parent gap with zero sibling margins.</p>
        </CardBody>
      </Card>
    </PageContainer>
  ),
  examples: {
    widths: () => (
      <div className="flex w-full flex-col gap-24">
        <PageContainer width="narrow" density="compact">
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Narrow (52rem)</CardTitle>
                <CardDescription>
                  Best for focused settings, forms, and long-form reading.
                </CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </PageContainer>
        <PageContainer width="lg" density="product">
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Large (72rem)</CardTitle>
                <CardDescription>
                  Default measure for dashboards and workspace pages.
                </CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </PageContainer>
        <PageContainer width="xl" density="editorial" gutters="editorial">
          <Card>
            <CardHeader>
              <CardHeading>
                <CardTitle>Extra large (80rem)</CardTitle>
                <CardDescription>
                  Wide showcase and marketing layouts with generous editorial gutters.
                </CardDescription>
              </CardHeading>
            </CardHeader>
          </Card>
        </PageContainer>
      </div>
    ),
  },
});
