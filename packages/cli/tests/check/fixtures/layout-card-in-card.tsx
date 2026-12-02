import { Card, CardBody, WellCard } from '@caustic-ui/react';

function InnerPanel() {
  return <Card>nested through local helper</Card>;
}

export function NestedCards() {
  return (
    <div className="grid gap-16">
      <Card>
        <CardBody>
          <Card>card in card</Card>
          <WellCard>well in card</WellCard>
          <InnerPanel />
        </CardBody>
      </Card>
      <WellCard>
        <Card>card in well</Card>
        <WellCard>well in well</WellCard>
      </WellCard>
      <div className="grid gap-4 rounded-lg bg-bg-sunken p-4">
        <Card>sibling one</Card>
        <WellCard>sibling two</WellCard>
      </div>
    </div>
  );
}
