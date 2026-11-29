import { Button } from '@caustic-ui/react';

export function Order() {
  return (
    <div>
      <div tabIndex={3} />
      <Button tabIndex={1}>Save</Button>
      <div tabIndex="2" />
      <div tabIndex={0} />
      <div tabIndex={-1} />
    </div>
  );
}
