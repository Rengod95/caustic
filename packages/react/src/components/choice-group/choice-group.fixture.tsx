import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ChoiceGroup, ChoiceGroupItem, type ChoiceGroupProps } from './choice-group.tsx';

type P = Partial<ChoiceGroupProps>;

// ---- layout answer (the default)
const Answers = (props: P) => (
  <ChoiceGroup question="Should saved cards show the expiry date?" {...props}>
    <ChoiceGroupItem value="show" title="Show expiry" description="“Card •••• 4242, 08/27”" />
    <ChoiceGroupItem value="hide" title="Hide expiry" description="Shorter rows, details on tap" />
  </ChoiceGroup>
);

// ---- layout card
const Plans = (props: P) => (
  <ChoiceGroup layout="card" aria-label="Plan" defaultValue="pro" {...props}>
    <ChoiceGroupItem
      value="starter"
      title="Starter"
      description="1 editor, 3 projects"
      price="$0"
      priceUnit=" / month"
    />
    <ChoiceGroupItem
      value="pro"
      title="Pro"
      description="Unlimited projects"
      price="$24"
      priceUnit=" / month"
    />
    <ChoiceGroupItem
      value="team"
      title="Team"
      description="Roles & audit log"
      price="$64"
      priceUnit=" / month"
    />
  </ChoiceGroup>
);

const Targets = (props: P) => (
  <ChoiceGroup
    layout="card"
    type="multiple"
    aria-label="Export targets"
    defaultValue={['react', 'tokens']}
    {...props}
  >
    <ChoiceGroupItem value="react" title="React" description="Components + Tailwind" />
    <ChoiceGroupItem value="swiftui" title="SwiftUI" description="Views + asset catalog" />
    <ChoiceGroupItem value="tokens" title="Tokens" description="DTCG JSON" />
  </ChoiceGroup>
);

export const fixture: Fixture = defineFixture({
  id: 'choice-group',
  // Cases: the default layout is answer (the expiry question in a 400px column, nothing chosen unless defaultValue says so);
  // layout card shows the plans, or the export targets for type="multiple".
  render: (props) => {
    const p: P = props;
    if (p.layout === 'card') return p.type === 'multiple' ? <Targets {...p} /> : <Plans {...p} />;
    return (
      <div className="w-400">
        <Answers {...p} />
      </div>
    );
  },
  examples: {
    // The agent's question with two answers, the first chosen.
    'clarification-answer': () => (
      <div className="w-400">
        <Answers defaultValue="show" />
      </div>
    ),
    'choice-cards-choice-cards': () => (
      <>
        <Plans />
        <Targets />
      </>
    ),
  },
});
