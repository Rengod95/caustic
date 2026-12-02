import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { OverflowCluster } from './overflow-cluster.tsx';

const TAGS = [
  'Design tokens',
  'Accessibility',
  'Typography',
  'Layout',
  'Motion',
  'Dark theme',
  'Keyboard',
  'Localization',
].map((label) => (
  <Badge key={label} variant="soft">
    {label}
  </Badge>
));

export const fixture: Fixture = defineFixture({
  id: 'overflow-cluster',
  frame: (children) => <div className="w-shell-list max-w-full">{children}</div>,
  render: (props) => <OverflowCluster items={TAGS} {...props} />,
  examples: {
    constrainedWidths: () => (
      <div className="flex w-full flex-col gap-16">
        <div className="w-full max-w-popover-sm rounded-md border border-border-subtle bg-surface p-12">
          <OverflowCluster items={TAGS} gap="xs" popoverLabel="Remaining labels" />
        </div>
        <div className="w-full max-w-dialog-md rounded-md border border-border-subtle bg-surface p-12">
          <OverflowCluster
            items={TAGS}
            gap="sm"
            overflowLabel={(count) => `+${count} more`}
            popoverLabel="Additional tags"
          />
        </div>
      </div>
    ),
  },
});
