import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { PolicyFindings, PolicyFindingsItem, PolicyFindingsList, PolicyFindingsSummary, type PolicyFindingsItemProps, type PolicyFindingsListProps } from './policy-findings.tsx';

const counts = { errors: 1, warnings: 2, passes: 38 };

const findings = (severity?: PolicyFindingsItemProps['severity']) => (
  <>
    <PolicyFindingsItem
      severity={severity} title="Literal color in a component" location="Button / Ghost › hover › fill"
      action={<Button variant="soft" size="xs" aria-label="Fix: Literal color in a component">Fix</Button>}
    />
    <PolicyFindingsItem
      severity="warning" title="Radius not concentric" location="Card › Media, 16 inside 12"
      action={<Button tone="neutral" variant="soft" size="xs" aria-label="Show: Radius not concentric">Show</Button>}
    />
    <PolicyFindingsItem
      severity="warning" title="Deprecated token in use" location="color/brand/legacy × 4"
      action={<Button tone="neutral" variant="soft" size="xs" aria-label="Migrate: Deprecated token in use">Migrate</Button>}
    />
    <PolicyFindingsItem severity="pass" title="All text meets AA" location="42 pairs, 3 themes" />
  </>
);

const fixture: Fixture = defineFixture({
  id: 'policy-findings',
  render: props => {
    // Item-level props (severity) apply to the first finding; size applies to the list.
    const { severity, ...rest } = props as Partial<PolicyFindingsListProps> & Pick<PolicyFindingsItemProps, 'severity'>;
    return (
      <PolicyFindings>
        <PolicyFindingsSummary counts={counts} />
        <PolicyFindingsList aria-label="Policy findings" {...rest}>{findings(severity)}</PolicyFindingsList>
      </PolicyFindings>
    );
  },
  frame: children => <div className="w-440">{children}</div>,
  examples: {
    'policy-findings': () => (
      <PolicyFindings>
        <PolicyFindingsSummary counts={counts} />
        <PolicyFindingsList aria-label="Policy findings">{findings()}</PolicyFindingsList>
      </PolicyFindings>
    ),
    'policy-findings-parts': () => (
      <div className="grid gap-24">
        <PolicyFindingsSummary counts={counts} />
        <PolicyFindingsList aria-label="Findings without the summary">{findings()}</PolicyFindingsList>
      </div>
    ),
  },
});
export default fixture;
