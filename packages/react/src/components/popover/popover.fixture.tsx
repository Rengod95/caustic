import { SlidersHorizontal } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { NumberField } from '../number-field/number-field.tsx';
import { Popover, PopoverDescription } from './popover.tsx';

export const fixture: Fixture = defineFixture({
  id: 'popover',
  render: (props) => (
    <div className="grid justify-items-start gap-10">
      <Popover
        inline
        defaultOpen
        title="Spacing"
        showClose
        closeLabel="Close"
        anchor={
          <Button variant="outline" size="sm">
            Spacing
          </Button>
        }
        {...props}
      >
        <PopoverDescription>Gap and padding are bound to tokens.</PopoverDescription>
      </Popover>
    </div>
  ),
  examples: {
    anchored: () => (
      <div className="flex items-start gap-24">
        <div className="grid justify-items-start gap-10">
          <Popover
            inline
            title="Spacing"
            showClose
            closeLabel="Close"
            anchor={
              <Button variant="outline" size="sm">
                <SlidersHorizontal />
                Spacing
              </Button>
            }
          >
            <div className="grid grid-cols-2 gap-6">
              <NumberField label="Gap" defaultValue={12} aria-label="Gap" />
              <NumberField label="Pad" defaultValue={16} aria-label="Padding" />
            </div>
            <div className="flex items-center justify-between gap-8">
              <span className="text-body text-text-tertiary">Bound to space/3</span>
              <Button variant="ghost" size="xs">
                Detach
              </Button>
            </div>
          </Popover>
        </div>
      </div>
    ),
  },
});
