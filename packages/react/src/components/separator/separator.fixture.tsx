import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { Progress } from '../progress/progress.tsx';
import { Separator } from './separator.tsx';

export default defineFixture({
  id: 'separator',
  render: props => <div className="flex h-control-md w-240 items-center"><Separator decorative={false} {...props} /></div>,
  examples: {
    'separator-and-spinner': () => (
      <div className="grid gap-14">
        <Separator />
        <Separator label="or continue with" />
        <div className="flex h-control-md flex-wrap items-center gap-12">
          <span className="text-small">Draft</span><Separator orientation="vertical" />
          <span className="text-small">3 frames</span><Separator orientation="vertical" />
          <span className="text-small">Edited 2m ago</span>
        </div>
        <div className="flex flex-wrap items-center gap-16">
          <Progress shape="ring" size="sm" /><Progress shape="ring" /><Progress shape="ring" size="lg" /><Progress shape="ring" tone="accent" />
          <Button tone="secondary" size="sm" loading>Saving</Button>
        </div>
      </div>
    ),
  },
});
