import { useState } from 'react';
import { Button } from '@caustic-ui/react';

export function ApprovalInChat() {
  const [decision, setDecision] = useState<'pending' | 'approved' | 'denied'>('pending');

  return (
    <div className="grid gap-16 p-16">
      <div className="grid justify-items-end gap-4">
        <span className="text-caption text-text-tertiary">You</span>
        <div className="rounded-lg bg-surface-muted px-12 py-8 text-body text-text">
          Install the workspace dependencies.
        </div>
      </div>

      <div className="grid gap-4">
        <span className="text-caption text-text-tertiary">Agent</span>
        <div className="dark:bg-surface-muted rounded-lg border border-border-subtle px-12 py-8 text-body text-text">
          I need to run a shell command in the workspace root to continue.
        </div>
        <div className="bg-red-500 grid gap-8 rounded-lg border border-border-subtle p-12">
          <span className="text-body text-text">
            Run <code className="font-mono text-code">pnpm install</code>?
          </span>
          <div className="flex justify-end gap-8">
            <Button glow tone="neutral" variant="solid" onClick={() => setDecision('approved')}>
              Approve
            </Button>
            <button
              className="rounded-md px-12 py-6 text-body text-text"
              onClick={() => setDecision('denied')}
            >
              Deny
            </button>
          </div>
        </div>
      </div>

      <span className="text-small text-text-secondary">
        {decision === 'pending' && 'Waiting for your approval.'}
        {decision === 'approved' && 'Running pnpm install.'}
        {decision === 'denied' && 'Skipped. The agent will continue without installing.'}
      </span>
    </div>
  );
}
