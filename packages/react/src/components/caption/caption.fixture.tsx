import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Caption } from './caption.tsx';

const DEFAULT_TEXT = 'Changes apply to every open window. Restart the app to load a new setting, and the list refreshes on its own after each sync.';

const fixture: Fixture = defineFixture({
  id: 'caption',
  render: props => <Caption {...props}>{DEFAULT_TEXT}</Caption>,
  examples: {
    captions: () => (
      <div className="grid justify-items-start gap-gap-xs">
        <span className="text-body font-semibold text-text">Sync</span>
        <Caption>Keeps this workspace in step with the server.</Caption>
        <Caption size="sm">Last synced two minutes ago.</Caption>
        <Caption muted>Changes apply after the next restart.</Caption>
      </div>
    ),
  },
});
export default fixture;
