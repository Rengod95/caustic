import { Braces, CodeXml, FileCode, FileUp, Link } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ChoiceTiles, ChoiceTilesItem, type ChoiceTilesProps } from './choice-tiles.tsx';

type P = Partial<ChoiceTilesProps>;

// A tile without an icon is laid out caption under name, one with an icon glyph over name.
const formats: [string, string, string][] = [
  ['svg', 'SVG', 'vector'],
  ['png', 'PNG', '2×'],
  ['jpg', 'JPG', 'quality'],
  ['webp', 'WebP', 'quality'],
  ['pdf', 'PDF', 'print'],
  ['fig', 'FIG', 'selection'],
  ['jsx', 'JSX', 'React'],
  ['tokens', 'Tokens', 'DTCG'],
];

const sources = [
  { id: 'url', label: 'URL', icon: <Link /> },
  { id: 'file', label: 'File', icon: <FileUp /> },
  { id: 'html', label: 'HTML', icon: <CodeXml /> },
  { id: 'jsx', label: 'JSX', icon: <FileCode /> },
  { id: 'workspace', label: 'Workspace', icon: <Braces /> },
];

const FormatTiles = (props: P) => (
  <ChoiceTiles aria-label="Export format" defaultValue="png" {...props}>
    {formats.map(([id, label, caption]) => (
      <ChoiceTilesItem key={id} value={id} title={label} description={caption} />
    ))}
  </ChoiceTiles>
);

const SourceTiles = (props: P) => (
  <ChoiceTiles aria-label="Import source" defaultValue="file" columns="5" {...props}>
    {sources.map((s) => (
      <ChoiceTilesItem key={s.id} value={s.id} title={s.label} icon={s.icon} />
    ))}
  </ChoiceTiles>
);

export const fixture: Fixture = defineFixture({
  id: 'choice-tiles',
  // Cases: the export formats in a 400px column.
  render: (props: P) => (
    <div className="w-400 max-w-full">
      <FormatTiles {...props} />
    </div>
  ),
  examples: {
    // Border or fill: outline (default) draws an edge on every tile; soft fills them with surface-muted and no edge. The chosen
    // tile inverts in both; the last grid turns the corner check on (check). The icon tiles are a separate grid: every tile of
    // one grid takes the same glyph layout.
    'choice-tiles-fill': () => (
      <div className="grid w-400 max-w-full gap-16">
        <FormatTiles />
        <FormatTiles variant="soft" />
        <SourceTiles variant="soft" />
        <FormatTiles check />
      </div>
    ),
  },
});
