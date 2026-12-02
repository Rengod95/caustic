import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Card, CardDescription, CardHeader, CardHeading, CardTitle } from '../card/card.tsx';
import { Switcher } from './switcher.tsx';

export const fixture: Fixture = defineFixture({
  id: 'switcher',
  render: (props) => (
    <Switcher {...props}>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Primary region</CardTitle>
            <CardDescription>
              Sits side by side when the container reaches the threshold width.
            </CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Secondary region</CardTitle>
            <CardDescription>
              Collapses into a single vertical stack inside narrow panels or sidebars.
            </CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Tertiary region</CardTitle>
            <CardDescription>Maintains equal column width by default.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </Switcher>
  ),
  examples: {
    containerAware: () => (
      <div className="flex w-full flex-col gap-24">
        <div className="w-full max-w-dialog-lg rounded-lg border border-border-subtle bg-bg-sunken p-12">
          <Switcher threshold="sm" gap="md">
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Wide container</CardTitle>
                  <CardDescription>
                    Container exceeds 480px so items align in a row.
                  </CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Companion pane</CardTitle>
                  <CardDescription>Shares width equally with its sibling.</CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </Switcher>
        </div>
        <div className="w-full max-w-popover-md rounded-lg border border-border-subtle bg-bg-sunken p-12">
          <Switcher threshold="sm" gap="md">
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Narrow container</CardTitle>
                  <CardDescription>Same Switcher stacks automatically below 480px.</CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Stacked pane</CardTitle>
                  <CardDescription>No viewport media query required.</CardDescription>
                </CardHeading>
              </CardHeader>
            </Card>
          </Switcher>
        </div>
      </div>
    ),
  },
});
