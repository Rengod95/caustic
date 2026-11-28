import { useState } from 'react';
import { Plus } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { GridTracks, type GridTracksProps, type TrackList } from './grid-tracks.tsx';

// The Auto track comes first so the first unit item (probed by the base rule) is an inactive one;
// the selected state passes its own tracks.
const initial: TrackList = [
  { size: null, unit: 'auto' },
  { size: 1, unit: 'fr' },
  { size: 240, unit: 'px' },
];

/** The footer is the caller's: a Button that appends a track through the controlled tracks. */
function Sample(props: Partial<GridTracksProps>) {
  const [tracks, setTracks] = useState<TrackList>(props.tracks ?? props.defaultTracks ?? initial);
  return (
    <div className="w-272 max-w-full">
      <GridTracks
        heading="Grid tracks"
        trackLabel={(n) => `Track ${n}`}
        unitLabel={(n) => `Track ${n} unit`}
        removeLabel={(n) => `Remove track ${n}`}
        autoLabel="Auto"
        footer={
          <Button
            variant="outline"
            size="sm"
            iconStart={<Plus />}
            className="w-full"
            onClick={() => setTracks([...tracks, { size: 1, unit: 'fr' }])}
          >
            Add column
          </Button>
        }
        {...props}
        tracks={tracks}
        onTracksChange={(next) => {
          setTracks(next);
          props.onTracksChange?.(next);
        }}
      />
    </div>
  );
}

export const fixture: Fixture = defineFixture({
  id: 'grid-tracks',
  render: (props) => <Sample {...props} />,
  examples: {
    // Each size steps the row and field height (24 / 28 / 32 / 40), the type, the insets and the gaps.
    'grid-tracks-sizes': () => (
      <div className="flex flex-wrap items-start gap-24">
        {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
          <Sample key={size} size={size} heading={`Size ${size}`} />
        ))}
      </div>
    ),
  },
});
