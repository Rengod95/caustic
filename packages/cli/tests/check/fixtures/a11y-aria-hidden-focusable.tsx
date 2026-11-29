import { IconButton, Button } from '@caustic-ui/react';

export function Hidden({ ready }: { ready: boolean }) {
  return (
    <div>
      <button type="button" aria-hidden="true">Skip</button>
      <a href="/x" aria-hidden>Link</a>
      <div tabIndex={0} aria-hidden={true} />
      <Button aria-hidden>Hidden</Button>
      <button type="button" aria-hidden="true" tabIndex={-1}>fine</button>
      <button type="button" aria-hidden="true" disabled>fine</button>
      <span aria-hidden="true">decorative</span>
      <svg aria-hidden="true" />
      <input type="hidden" aria-hidden="true" />
      <button type="button" aria-hidden={ready}>unknown</button>
      <IconButton label="Close" tabIndex={-1} aria-hidden="true" />
    </div>
  );
}
