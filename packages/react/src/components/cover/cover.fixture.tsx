import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import {
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
} from '../card/card.tsx';
import { Cover, CoverBottom, CoverCenter, CoverTop, type CoverProps } from './cover.tsx';

type Props = Partial<CoverProps>;

export const fixture: Fixture = defineFixture({
  id: 'cover',
  render: (props: Props) => (
    <div className="h-[440px] w-full overflow-hidden rounded-lg border border-border-subtle">
      <Cover minHeight="contained" surface="bg" {...props}>
        <CoverTop>
          <div className="flex items-center justify-between text-small text-text-secondary">
            <span className="font-medium text-text">Workspace setup</span>
            <span>Step 1 of 3</span>
          </div>
        </CoverTop>
        <CoverCenter>
          <div className="mx-auto w-full max-w-stepper-max">
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Create a project</CardTitle>
                  <CardDescription>
                    Start from a clean repository or connect an existing remote workspace.
                  </CardDescription>
                </CardHeading>
              </CardHeader>
              <CardBody>
                <p className="text-body text-text-secondary">
                  CoverCenter stays vertically centered while CoverTop and CoverBottom remain pinned
                  to the top and bottom edges.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm">Continue</Button>
              </CardFooter>
            </Card>
          </div>
        </CoverCenter>
        <CoverBottom>
          <div className="flex items-center justify-center gap-16 text-caption text-text-tertiary">
            <span>Status</span>
            <span>Documentation</span>
            <span>Support</span>
          </div>
        </CoverBottom>
      </Cover>
    </div>
  ),
  examples: {
    dialogHeight: () => (
      <Cover
        minHeight="dialog"
        padding="xl"
        gap="xl"
        surface="sunken"
        className="rounded-lg border border-border-subtle"
      >
        <CoverCenter>
          <div className="mx-auto flex max-w-measure-narrow flex-col items-center gap-16 text-center">
            <h2 className="text-title font-normal text-balance text-text">
              All environments healthy
            </h2>
            <p className="text-body text-pretty text-text-secondary">
              No active incidents reported across production or staging clusters.
            </p>
            <Button variant="soft" size="sm">
              View history
            </Button>
          </div>
        </CoverCenter>
      </Cover>
    ),
    surfaceFrame: () => (
      <div className="h-[320px] w-full overflow-hidden rounded-lg border border-border-subtle">
        <Cover minHeight="contained" padding="md" gap="md" surface="surface">
          <CoverTop>
            <span className="text-caption uppercase tracking-kicker text-text-tertiary">
              Preview stage
            </span>
          </CoverTop>
          <CoverCenter>
            <div className="mx-auto max-w-measure-narrow text-center">
              <p className="text-title-sm font-medium text-balance text-text">
                Optically centered empty canvas
              </p>
            </div>
          </CoverCenter>
          <CoverBottom>
            <span className="text-caption text-text-tertiary">Ready for input</span>
          </CoverBottom>
        </Cover>
      </div>
    ),
  },
});
