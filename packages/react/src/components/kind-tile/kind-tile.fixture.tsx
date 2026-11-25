import { defineFixture } from '../../lib/fixture.ts';
import { CATEGORY_KINDS } from '../kind-glyph/category.ts';
import { KindTile } from './kind-tile.tsx';

export default defineFixture({
  id: 'kind-tile',
  render: props => <KindTile kind="inject" {...props} />,
  examples: {
    'kind-tiles': () => (
      <div className="grid gap-8">
        <div className="flex items-center gap-8">
          {CATEGORY_KINDS.map(kind => <KindTile key={kind} kind={kind} />)}
        </div>
        <div className="flex items-center gap-8">
          {CATEGORY_KINDS.map(kind => <KindTile key={kind} kind={kind} variant="solid" />)}
        </div>
      </div>
    ),
  },
});
