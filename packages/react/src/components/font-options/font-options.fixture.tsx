import { defineFixture } from '../../lib/fixture.ts';
import { FontOptions, type FontAxis } from './font-options.tsx';

const axes: FontAxis[] = [
  { tag: 'wght', label: 'Weight', min: 200, max: 800 },
  { tag: 'opsz', label: 'Optical size', min: 6, max: 72 },
];
export default defineFixture({
  id: 'font-options',
  render: props => <FontOptions cssFamily="Newsreader, serif" axes={axes} {...props} />,
  examples: {
    'variable-axes-and-opentype': () => <FontOptions cssFamily="Newsreader, serif" axes={axes} />,
  },
});
