import { defineFixture } from '../../lib/fixture.ts';
import { Progress } from './progress.tsx';

export default defineFixture({
  id: 'progress',
  render: props => <div className="w-240"><Progress aria-label="Upload" value={64} {...props} /></div>,
  examples: {
    // The former Spinner (round 3): indeterminate by default; a value makes it determinate.
    'progress-ring': () => (
      <div className="grid gap-16">
        <div className="flex flex-wrap items-center gap-16">
          <Progress layout="ring" size="xs" /><Progress layout="ring" size="sm" /><Progress layout="ring" />
          <Progress layout="ring" size="lg" /><Progress layout="ring" tone="info" /><Progress layout="ring" tone="neutral" />
        </div>
        <div className="flex flex-wrap items-center gap-16">
          <Progress layout="ring" variant="soft" tone="info" /><Progress layout="ring" variant="outline" tone="success" />
          <Progress layout="ring" variant="ghost" tone="danger" />
        </div>
        <div className="flex flex-wrap items-center gap-16">
          <Progress layout="ring" label="Upload" value={25} /><Progress layout="ring" label="Upload" value={64} tone="info" />
          <Progress layout="ring" label="Upload" value={90} size="lg" tone="success" />
        </div>
      </div>
    ),
  },
});
