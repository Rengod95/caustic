import { Plus } from '@caustic-ui/react/icons';
import { Button } from '@caustic-ui/react';

export function Toolbar({ go }: { go: () => void }) {
  return (
    <div>
      <button type="button" onClick={go}><Plus /></button>
      <button type="button"><svg viewBox="0 0 1 1" /></button>
      <Button><Plus /></Button>
      <button type="button" aria-label="Add"><Plus /></button>
      <button type="button" title="Add"><Plus /></button>
      <button type="button"><Plus /> Add</button>
      <button type="button"><Plus /><span className="sr-only">Add</span></button>
      <button type="button"><Plus aria-label="Add" /></button>
      <button type="button">{'+'}</button>
      <Button><Plus /> Add</Button>
    </div>
  );
}
