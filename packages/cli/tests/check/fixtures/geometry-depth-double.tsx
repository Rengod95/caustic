import { cn } from '@caustic-ui/react';

export function Depths({ elevated, floating }: { elevated?: boolean; floating?: boolean }) {
  return (
    <div className="grid gap-16">
      <div className="rounded-md bg-surface shadow-edge shadow-md">edge + md</div>
      <div className="rounded-md bg-surface shadow-edge-strong shadow-lg">strong + lg</div>
      <div className={cn('rounded-md bg-surface shadow-edge', elevated && 'shadow-sm')}>conditional overlap</div>
      <div className="rounded-md bg-surface shadow-edge hover:shadow-md">state-prefixed ok</div>
      <div className={cn('rounded-md bg-surface', floating ? 'shadow-md' : 'shadow-edge')}>exclusive ok</div>
      <div className="rounded-md bg-surface shadow-edge">resting ok</div>
      <div className="rounded-md bg-surface shadow-md">floating ok</div>
    </div>
  );
}
