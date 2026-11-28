import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { LoadingIndicator } from './loading-indicator.tsx';

export const fixture: Fixture = defineFixture({
  id: 'loading-indicator',
  render: (props) => (
    <div className="w-240">
      <LoadingIndicator {...props} />
    </div>
  ),
  examples: {
    'loading-indicator-ring': () => (
      <div className="flex flex-wrap items-center gap-16">
        <LoadingIndicator layout="ring" size="xs" />
        <LoadingIndicator layout="ring" size="sm" />
        <LoadingIndicator layout="ring" />
        <LoadingIndicator layout="ring" size="lg" />
        <LoadingIndicator layout="ring" tone="info" />
        <LoadingIndicator layout="ring" tone="danger" />
      </div>
    ),
  },
});
