import { Droplet } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { PercentField } from './percent-field.tsx';

export default defineFixture({
  id: 'percent-field',
  render: props => <div className="w-200"><PercentField aria-label="Opacity" label={<Droplet />} defaultValue={50} {...props} /></div>,
  examples: {
    states: () => (
      <div className="grid w-200 gap-6">
        <PercentField aria-label="Opacity" label={<Droplet />} defaultValue={100} />
        <PercentField aria-label="Fill" label="F" defaultValue={64} variant="outline" />
        <PercentField aria-label="Zoom" defaultValue={150} min={10} max={800} />
        <PercentField aria-label="Mixed" label="M" mixed mixedLabel="Mixed" />
        <PercentField aria-label="Invalid" defaultValue={120} invalid />
        <PercentField aria-label="Disabled" defaultValue={30} disabled />
      </div>
    ),
  },
});
