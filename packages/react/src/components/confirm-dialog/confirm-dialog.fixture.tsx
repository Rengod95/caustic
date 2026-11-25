import { Trash2 } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { ConfirmDialog } from './confirm-dialog.tsx';

// The docs stage: a scrim behind the inline dialog, so the specimen reads as a dialog on the page.
const stage = 'relative grid w-full place-items-center overflow-hidden rounded-md bg-scrim px-16 py-28';

export default defineFixture({
  id: 'confirm-dialog',
  render: props => (
    <ConfirmDialog inline title="Delete 3 files?" description="This cannot be undone." confirmLabel="Delete" cancelLabel="Cancel" {...props} />
  ),
  examples: {
    'confirm-dialog': () => (
      <div className={stage}>
        <ConfirmDialog inline title="Delete 3 files?" description="This cannot be undone." confirmLabel="Delete" cancelLabel="Cancel" />
      </div>
    ),
    'confirm-dialog-danger': () => (
      <div className={stage}>
        <ConfirmDialog inline tone="danger" icon={<Trash2 />} title="Delete 3 files?" description="This cannot be undone." confirmLabel="Delete" cancelLabel="Cancel" />
      </div>
    ),
    'confirm-dialog-busy': () => (
      <div className={stage}>
        <ConfirmDialog inline busy title="Delete 3 files?" description="This cannot be undone." confirmLabel="Delete" cancelLabel="Cancel" />
      </div>
    ),
  },
});
