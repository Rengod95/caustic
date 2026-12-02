import { Card } from '@caustic-ui/react';

export function Measures() {
  return (
    <Card>
      <p className="max-w-[45ch] text-body">Narrow raw</p>
      <p className="max-w-[65ch] text-body">Prose raw</p>
      <p className="max-w-[72.5ch] text-body">Decimal raw</p>
      <p className="max-w-measure-narrow max-w-measure-body max-w-measure-prose text-body">Tokens</p>
    </Card>
  );
}
