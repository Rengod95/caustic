import { Button, Card } from '@caustic-ui/react';

export function Bad({ quiet }: { quiet: boolean }) {
  return (
    <Card variant="surface" size="huge">
      <Button variant="solidd">One</Button>
      <Button variant={quiet ? 'ghost' : 'loud'}>Two</Button>
      <Button size={quiet ? 'sm' : 'md'} tone="neutral">Three</Button>
    </Card>
  );
}
