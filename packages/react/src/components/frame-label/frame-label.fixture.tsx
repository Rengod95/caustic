import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { FrameLabel } from './frame-label.tsx';

export const fixture: Fixture = defineFixture({
  id: 'frame-label',
  // The canvas host places the label above its frame; the frame stands in for it.
  frame: (children) => (
    <div className="relative h-48 w-320 overflow-hidden rounded-md bg-bg-sunken">{children}</div>
  ),
  render: (props) => {
    const { name, dimensions, ...p } = props;
    const label = typeof name === 'string' ? name : undefined;
    const size = typeof dimensions === 'string' ? dimensions : undefined;
    return p.kind === 'frame' ? (
      <FrameLabel
        rect={{ left: 16, top: 16 }}
        {...p}
        name={label ?? 'Checkout / iOS'}
        dimensions={size ?? '390 × 844'}
      />
    ) : (
      <FrameLabel
        rect={{ left: 16, top: 16 }}
        {...p}
        name={label ?? 'Checkout / Desktop'}
        dimensions={size ?? '960 × 600'}
      />
    );
  },
  examples: {},
});
