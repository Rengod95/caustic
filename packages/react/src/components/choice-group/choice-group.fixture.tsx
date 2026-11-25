import { Braces, CodeXml, FileCode, FileUp, Link } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { ChoiceGroup, ChoiceGroupItem, type ChoiceGroupProps } from './choice-group.tsx';

type P = Partial<ChoiceGroupProps>;

// ---- layout card (was ChoiceCards)
const Plans = (props: P) => (
  <ChoiceGroup aria-label="Plan" defaultValue="pro" {...props}>
    <ChoiceGroupItem value="starter" title="Starter" description="1 editor · 3 projects" price="$0" priceUnit=" / month" />
    <ChoiceGroupItem value="pro" title="Pro" description="Unlimited projects" price="$24" priceUnit=" / month" />
    <ChoiceGroupItem value="team" title="Team" description="Roles & audit log" price="$64" priceUnit=" / month" />
  </ChoiceGroup>
);

const Targets = (props: P) => (
  <ChoiceGroup type="multiple" aria-label="Export targets" defaultValue={['react', 'tokens']} {...props}>
    <ChoiceGroupItem value="react" title="React" description="Components + Tailwind" />
    <ChoiceGroupItem value="swiftui" title="SwiftUI" description="Views + asset catalog" />
    <ChoiceGroupItem value="tokens" title="Tokens" description="DTCG JSON" />
  </ChoiceGroup>
);

// ---- layout tile (was OptionTiles). A tile with an icon is laid out glyph over name, one without caption over name.
const formats: [string, string, string][] = [
  ['svg', 'SVG', 'vector'], ['png', 'PNG', '2×'], ['jpg', 'JPG', 'quality'], ['webp', 'WebP', 'quality'],
  ['pdf', 'PDF', 'print'], ['fig', 'FIG', 'selection'], ['jsx', 'JSX', 'React'], ['tokens', 'Tokens', 'DTCG'],
];

const sources = [
  { id: 'url', label: 'URL', icon: <Link /> },
  { id: 'file', label: 'File', icon: <FileUp /> },
  { id: 'html', label: 'HTML', icon: <CodeXml /> },
  { id: 'jsx', label: 'JSX', icon: <FileCode /> },
  { id: 'workspace', label: 'Workspace', icon: <Braces /> },
];

const FormatTiles = (props: P) => (
  <ChoiceGroup layout="tile" aria-label="Export format" defaultValue="png" {...props}>
    {formats.map(([id, label, caption]) => <ChoiceGroupItem key={id} value={id} title={label} description={caption} />)}
  </ChoiceGroup>
);

const SourceTiles = (props: P) => (
  <ChoiceGroup layout="tile" aria-label="Import source" defaultValue="file" columns="5" {...props}>
    {sources.map(s => <ChoiceGroupItem key={s.id} value={s.id} title={s.label} icon={s.icon} />)}
  </ChoiceGroup>
);

// ---- layout answer (was Clarification)
const Answers = (props: P) => (
  <ChoiceGroup layout="answer" question="Should saved cards show the expiry date?" {...props}>
    <ChoiceGroupItem value="show" title="Show expiry" description="“Visa •••• 4242 · 08/27”" />
    <ChoiceGroupItem value="hide" title="Hide expiry" description="Shorter rows, details on tap" />
  </ChoiceGroup>
);

export default defineFixture({
  id: 'choice-group',
  // Cases: layout picks the content (card: the plans, or the export targets for type="multiple"; tile: the export
  // formats, in a 400px column; answer: the expiry question in a 400px column, nothing chosen unless defaultValue says so).
  render: props => {
    const p = props as P;
    if (p.layout === 'tile') return <div className="w-400"><FormatTiles {...p} /></div>;
    if (p.layout === 'answer') return <div className="w-400"><Answers {...p} /></div>;
    return p.type === 'multiple' ? <Targets {...p} /> : <Plans {...p} />;
  },
  examples: {
    'choice-cards-choice-cards': () => (
      <>
        <Plans />
        <Targets />
      </>
    ),
    // Border or fill (owner 2026-10-28): outline (default) draws an edge on every tile; soft fills them with surface-muted
    // and no edge. The chosen tile inverts in both; the last grid turns the corner check on (check). The icon tiles are a
    // separate grid: every tile of one grid takes the same glyph layout.
    'option-tiles-option-tiles-fill': () => (
      <div className="grid w-400 gap-16">
        <FormatTiles />
        <FormatTiles variant="soft" />
        <SourceTiles variant="soft" />
        <FormatTiles check />
      </div>
    ),
    // The agent's question with two answers, the first chosen (was Clarification; it had no example of its own).
    'clarification-answer': () => (
      <div className="w-400">
        <Answers defaultValue="show" />
      </div>
    ),
  },
});
