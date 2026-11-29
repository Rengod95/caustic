import { Card } from '@caustic-ui/react';

export function Springy() {
  return (
    <Card className="ease-spring-soft ease-[cubic-bezier(0.34,1.56,0.64,1)] ease-[cubic-bezier(0.2,0,0,1)]">
      <div style={{ transitionTimingFunction: 'cubic-bezier(0.5, -0.4, 0.5, 1.4)' }} />
      <div className="ease-[linear(0,0.6,1.08,1)] ease-standard" />
    </Card>
  );
}
