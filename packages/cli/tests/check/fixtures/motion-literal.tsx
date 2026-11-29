import { Card } from '@caustic-ui/react';

export function Timed({ open }: { open: boolean }) {
  return (
    <Card className="duration-[300ms] delay-[0.2s] ease-[cubic-bezier(0.4,0,0.2,1)] animate-[spin_1s_linear_infinite] [transition:opacity_200ms]">
      <div className="transition-[opacity] duration-base ease-standard duration-[var(--cs-duration-quick)]" style={{ transition: 'opacity 200ms ease-out', animationDuration: 400, transitionDelay: 0 }} />
      <div style={{ transition: 'opacity var(--cs-duration-base) var(--cs-ease-standard)', transform: open ? 'none' : 'scale(0.96)' }} />
    </Card>
  );
}
