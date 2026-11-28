import { Copy, PanelBottom, PanelLeft, PanelRight } from '../../icons/index.ts';
import type { ReactNode } from 'react';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { Checkbox } from '../checkbox/checkbox.tsx';
import { Input } from '../input/input.tsx';
import { Switch } from '../switch/switch.tsx';
import { Sheet } from './sheet.tsx';

// Canvas stage with a scrim over it; the sheet sits inside it. Sizes are token arithmetic.
const sideStage =
  'relative h-[calc(var(--cs-size-dialog-sm)-var(--cs-space-20))] w-full overflow-hidden rounded-md bg-bg-sunken canvas-grid [background-size:var(--cs-space-16)_var(--cs-space-16)]';
const caseStage =
  'relative h-[calc(var(--cs-size-dialog-sm)-var(--cs-space-20))] w-[calc(var(--cs-size-sheet-md)*2)] max-w-full overflow-hidden rounded-md bg-bg-sunken canvas-grid [background-size:var(--cs-space-16)_var(--cs-space-16)]';
const bottomStage =
  'relative mx-auto h-[var(--cs-size-popover-md)] w-full max-w-[calc(var(--cs-size-sheet-md)-var(--cs-space-20))] overflow-hidden rounded-md bg-bg-sunken canvas-grid [background-size:var(--cs-space-16)_var(--cs-space-16)]';
const scrim = <div aria-hidden className="absolute inset-0 bg-scrim" />;

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-28 items-center gap-10">{children}</div>
);
const Count = ({ children }: { children: ReactNode }) => (
  <span className="text-caption tabular-nums text-text-tertiary">{children}</span>
);

export const fixture: Fixture = defineFixture({
  id: 'sheet',
  // The stage follows the edge: a bottom sheet gets the short wide stage, a right sheet the side stage.
  render: (props) => {
    const edge = props.placement;
    return (
      <div className={edge === 'bottom' ? bottomStage : caseStage}>
        {scrim}
        <Sheet
          inline
          defaultOpen
          title="Filters"
          footer={
            <>
              <Button variant="ghost" size="sm">
                Reset
              </Button>
              <Button size="sm">Apply</Button>
            </>
          }
          {...props}
        >
          <p className="text-body text-text-secondary">Components</p>
        </Sheet>
      </div>
    );
  },
  examples: {
    side: () => (
      <>
        <div className={sideStage}>
          {scrim}
          <Sheet
            inline
            defaultOpen
            title="Filters"
            footer={
              <>
                <Button variant="ghost" size="sm">
                  Reset
                </Button>
                <Button size="sm">Show 51</Button>
              </>
            }
          >
            <Row>
              <Checkbox defaultChecked aria-label="Components" />
              <span className="min-w-0 flex-1">Components</span>
              <Count>42</Count>
            </Row>
            <Row>
              <Checkbox aria-label="Frames" />
              <span className="min-w-0 flex-1">Frames</span>
              <Count>18</Count>
            </Row>
            <Row>
              <Checkbox defaultChecked aria-label="Edited by agent" />
              <span className="min-w-0 flex-1">Edited by agent</span>
              <Count>9</Count>
            </Row>
          </Sheet>
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <Button variant="outline" size="sm" iconStart={<PanelRight />}>
            Open side sheet
          </Button>
          <Button variant="outline" size="sm" iconStart={<PanelLeft />}>
            Open left sheet
          </Button>
          <Button variant="outline" size="sm" iconStart={<PanelBottom />}>
            Open bottom sheet
          </Button>
        </div>
      </>
    ),
    left: () => (
      <div className={sideStage}>
        {scrim}
        <Sheet
          inline
          defaultOpen
          placement="left"
          title="Layers"
          description="Pick what the canvas shows."
          footer={
            <>
              <Button variant="ghost" size="sm">
                Hide all
              </Button>
              <Button size="sm">Done</Button>
            </>
          }
        >
          <Row>
            <Checkbox defaultChecked aria-label="Frames" />
            <span className="min-w-0 flex-1">Frames</span>
            <Count>18</Count>
          </Row>
          <Row>
            <Checkbox aria-label="Guides" />
            <span className="min-w-0 flex-1">Guides</span>
            <Count>6</Count>
          </Row>
        </Sheet>
      </div>
    ),
    padding: () => (
      <div className="grid gap-10">
        {(['sm', 'md', 'lg'] as const).map((padding) => (
          <div key={padding} className={sideStage}>
            {scrim}
            <Sheet
              inline
              defaultOpen
              padding={padding}
              title={`Padding ${padding}`}
              footer={<Button size="sm">Apply</Button>}
            >
              <Row>
                <Checkbox defaultChecked aria-label="Components" />
                <span className="min-w-0 flex-1">Components</span>
              </Row>
            </Sheet>
          </div>
        ))}
      </div>
    ),
    bottom: () => (
      <div className={bottomStage}>
        {scrim}
        <Sheet inline defaultOpen placement="bottom" title="Share “Pricing refresh”">
          <Input
            addons
            aria-label="Link"
            prefix="caustic.app/"
            defaultValue="orbit/pricing"
            suffix={
              <button
                type="button"
                className="inline-flex items-center gap-6 text-body font-medium text-text [&_svg]:size-icon-sm"
              >
                <Copy />
                Copy
              </button>
            }
          />
          <Row>
            <span className="min-w-0 flex-1">Anyone with the link can view</span>
            <Switch size="sm" aria-label="Public link" />
          </Row>
        </Sheet>
      </div>
    ),
  },
});
