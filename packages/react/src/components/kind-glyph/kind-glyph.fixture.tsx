import { defineFixture } from '../../lib/fixture.ts';
import { CATEGORY_KINDS } from './category.ts';
import { KindGlyph } from './kind-glyph.tsx';

export default defineFixture({
  id: 'kind-glyph',
  render: props => <KindGlyph kind="inject" {...props} />,
  examples: {
    'kind-glyphs': () => (
      <div className="flex items-center gap-12">
        {CATEGORY_KINDS.map(kind => <KindGlyph key={kind} kind={kind} size="md" />)}
      </div>
    ),
  },
});
