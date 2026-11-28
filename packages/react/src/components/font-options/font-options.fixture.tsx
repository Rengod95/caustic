import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { FontOptions, type FontAxis } from './font-options.tsx';

const axes: FontAxis[] = [
  { tag: 'wght', label: 'Weight', min: 200, max: 800 },
  { tag: 'opsz', label: 'Optical size', min: 6, max: 72 },
];
const fixture: Fixture = defineFixture({
  id: 'font-options',
  render: props => <FontOptions cssFamily="Newsreader, serif" axes={axes} {...props} />,
  examples: {
    'variable-axes-and-opentype': () => <FontOptions cssFamily="Newsreader, serif" axes={axes} />,
  },
});
export default fixture;
