import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ColorWell } from './color-well.tsx';

export const fixture: Fixture = defineFixture({
  id: 'color-well',
  render: (props) => <ColorWell aria-label="Fill color E2763F" color="#e2763f" {...props} />,
  examples: {
    // A translucent paint over the checkerboard, and a row of choices with one selected.
    'color-well-states': () => (
      <div className="flex items-center gap-12 p-4">
        <ColorWell
          aria-label="Fill 40 percent"
          color="color-mix(in oklab, #5f4994 40%, transparent)"
        />
        {['#e2763f', '#5f4994', '#2b8a6e'].map((c, i) => (
          <ColorWell
            key={c}
            aria-label={`Choice ${c}`}
            color={c}
            selected={i === 1}
            onClick={() => {}}
          />
        ))}
      </div>
    ),
  },
});
