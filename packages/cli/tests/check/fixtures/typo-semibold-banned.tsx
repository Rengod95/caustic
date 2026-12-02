import { Card } from '@caustic-ui/react';

export function Weights() {
  return (
    <Card>
      <h2 className="text-title-sm font-semibold text-text">Heading</h2>
      <span className="text-body hover:font-semibold">Hover</span>
      <p className="text-body font-normal text-text-secondary">Regular</p>
      <span className="text-body font-medium text-text">Medium</span>
    </Card>
  );
}
