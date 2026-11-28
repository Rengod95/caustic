import { Bell } from '../../icons/index.ts';
import { useId } from 'react';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { Toast, ToastViewport, type ToastProps } from './toast.tsx';

// Each generated case renders its own region, so the label is made unique to keep landmarks distinguishable.
function CaseRegion(props: Partial<ToastProps>) {
  const id = useId();
  return (
    <ToastViewport label={`Notifications ${id}`} className="static w-320">
      <Toast
        title="Published v2.4"
        description="orbit-pay.caustic.app"
        actionLabel="Open"
        dismissLabel="Dismiss"
        {...props}
      />
    </ToastViewport>
  );
}

export const fixture: Fixture = defineFixture({
  id: 'toast',
  render: (props) => <CaseRegion {...props} />,
  examples: {
    // A failure: danger glyph and text on the raised panel, no auto-dismiss.
    'toast-failed': () => (
      <Toast
        inline
        tone="danger"
        statusLabel="Failed"
        title="Publish failed"
        description="orbit-pay.caustic.app is unreachable"
        actionLabel="Retry"
      />
    ),
    // Every status tone: a glyph in the status text colour on the raised panel; the action is a ghost Button in all of them.
    'toast-tones': () => (
      <>
        <Toast
          inline
          title="Published v2.4"
          description="orbit-pay.caustic.app"
          actionLabel="Open"
        />
        <Toast
          inline
          tone="info"
          title="Sync paused"
          description="Reconnects when you are back online"
          actionLabel="Details"
        />
        <Toast
          inline
          tone="warning"
          title="2 tokens fail AA in dark"
          description="text/tertiary on surface is 3.9 : 1"
          actionLabel="Fix"
        />
        <Toast
          inline
          tone="danger"
          statusLabel="Failed"
          title="Publish failed"
          description="orbit-pay.caustic.app is unreachable"
          actionLabel="Retry"
        />
      </>
    ),
    // The look axis: solid (raised, default), subtle, soft and outline, each with an action and a close button.
    'toast-variants': () => (
      <>
        <Toast
          inline
          title="Published v2.4"
          description="orbit-pay.caustic.app"
          actionLabel="Open"
          dismissLabel="Dismiss"
        />
        <Toast
          inline
          variant="subtle"
          tone="info"
          title="Sync paused"
          description="Reconnects when you are back online"
          actionLabel="Details"
          dismissLabel="Dismiss"
        />
        <Toast
          inline
          variant="soft"
          tone="warning"
          title="2 tokens fail AA in dark"
          description="text/tertiary on surface is 3.9 : 1"
          actionLabel="Fix"
          dismissLabel="Dismiss"
        />
        <Toast
          inline
          variant="outline"
          tone="danger"
          statusLabel="Failed"
          title="Publish failed"
          description="orbit-pay.caustic.app is unreachable"
          actionLabel="Retry"
          dismissLabel="Dismiss"
        />
      </>
    ),
    // The leading glyph's vertical alignment: start (default) on the title line, center on the whole text block.
    'toast-icon-align': () => (
      <>
        <Toast
          inline
          tone="info"
          iconAlign="start"
          title="Sync paused"
          description="Reconnects when you are back online"
          dismissLabel="Dismiss"
        />
        <Toast
          inline
          tone="info"
          iconAlign="center"
          title="Sync paused"
          description="Reconnects when you are back online"
          dismissLabel="Dismiss"
        />
      </>
    ),
    // A custom action element in place of the label button.
    'toast-action': () => (
      <Toast
        inline
        tone="info"
        title="Link copied"
        action={
          <Button variant="outline" size="xs">
            Undo
          </Button>
        }
        dismissLabel="Dismiss"
      />
    ),
    // The optional close button (dismissLabel): after the action, or alone at the end.
    'toast-dismiss': () => (
      <>
        <Toast
          inline
          title="Published v2.4"
          description="orbit-pay.caustic.app"
          actionLabel="Open"
          dismissLabel="Dismiss"
        />
        <Toast
          inline
          tone="info"
          title="Sync paused"
          description="Reconnects when you are back online"
          dismissLabel="Dismiss"
        />
      </>
    ),
    toasts: () => (
      <>
        <Toast
          inline
          title="Published v2.4"
          description="orbit-pay.caustic.app"
          actionLabel="Open"
        />
        <Toast
          inline
          tone="neutral"
          title="Dark variant ready"
          description="14 tokens derived, 0 contrast issues"
          actionLabel="Review"
        />
        <Button variant="outline" size="sm" iconStart={<Bell />} className="w-full">
          Show a toast
        </Button>
      </>
    ),
  },
});
