import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { Progress } from '../progress/progress.tsx';
import { Skeleton } from '../skeleton/skeleton.tsx';
import { Alert, type AlertProps } from './alert.tsx';

export default defineFixture({
  id: 'alert',
  render: props => (
    <div className="w-384">
      <Alert dismissLabel="Dismiss" {...(props as Partial<AlertProps>)}>
        <b>2 tokens fail AA in dark.</b> text/tertiary on surface is 3.9 : 1.
      </Alert>
    </div>
  ),
  examples: {
    // All four status tones in the default variant: surface, status edge, text ink, status icon.
    'alert-tones': () => (
      <>
        <Alert tone="info">Theme changes apply to all 3 themes.</Alert>
        <Alert tone="success"><b>Published v2.4.</b> 42 pairs still meet AA.</Alert>
        <Alert tone="warning"><b>2 tokens fail AA in dark.</b> text/tertiary on surface is 3.9 : 1.</Alert>
        <Alert tone="danger"><b>Export failed.</b> The token file could not be written.</Alert>
      </>
    ),
    // One result or problem line: no box. Danger and warning problems, a success result, a neutral note, a retry action.
    'alert-line': () => (
      <>
        <Alert layout="line" tone="success">Saved to 3 devices.</Alert>
        <Alert layout="line" tone="danger" actions={[{ label: 'Retry' }]}>Could not reach the computer.</Alert>
        <Alert layout="line" tone="warning" size="sm">Key expires in 3 days.</Alert>
        <Alert layout="line" tone="neutral" size="xs">Nothing to review yet.</Alert>
      </>
    ),
    feedback: () => (
      <>
        <Alert tone="warning" action={<Button variant="ghost" size="xs">Fix</Button>}>
          <b>2 tokens fail AA in dark.</b> text/tertiary on surface is 3.9 : 1.
        </Alert>
        <Alert tone="info">Theme changes apply to all 3 themes.</Alert>
        <div className="flex flex-col gap-8">
          <Progress aria-label="Upload" value={64} />
          <Progress aria-label="Processing" indeterminate />
          <Progress aria-label="Done" value={100} />
        </div>
        <div className="flex flex-nowrap items-center gap-10">
          <Skeleton width={32} height={32} radius="md" />
          <div className="flex flex-1 flex-col gap-6">
            <Skeleton height={10} width="70%" />
            <Skeleton height={10} width="45%" />
          </div>
        </div>
      </>
    ),
    // The former Banner (round 3): layout page. Same content and order as the old banner example.
    'banner-banner': () => (
      <>
        <Alert layout="page" tone="info" dismissible dismissLabel="Dismiss" actions={[{ label: 'Learn more' }]}>
          <b>New:</b> themes can now inherit from another theme.
        </Alert>
        <Alert layout="page" tone="warning" actions={[{ label: 'Compare plans' }, { label: 'Upgrade', primary: true }]}>
          Your trial ends in 3 days. Projects stay read-only after that.
        </Alert>
        <Alert layout="page" tone="danger" actions={[{ label: 'Retry' }]}>
          Anthropic is not responding. Agent runs are paused.
        </Alert>
        <Alert layout="page" tone="success" dismissible dismissLabel="Dismiss">Published v2.4 to orbit-pay.caustic.app.</Alert>
        <Alert layout="page" tone="info" variant="soft" dismissible dismissLabel="Dismiss" actions={[{ label: 'Learn more' }]}>
          <b>New:</b> themes can now inherit from another theme.
        </Alert>
        <Alert layout="page" tone="warning" variant="soft" actions={[{ label: 'Upgrade', primary: true }]}>
          Your trial ends in 3 days. Projects stay read-only after that.
        </Alert>
      </>
    ),
  },
});
