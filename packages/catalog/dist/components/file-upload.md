# FileUpload

> Collect files through a drop zone and list each one with its upload progress, completion or failure.

- Import: `import { FileUpload } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add file-upload`
- Id: `file-upload`, category form
- Roles: `input.file`, also fits `feedback.progress`, `collection.list`
- Placement: form, overlay, page, end
- Also known as: dropzone, drag and drop, attachment, uploader, file picker, attach files, upload queue

## When to use

- It reports the chosen files; the app uploads them and feeds back each row with its status and progress.
- Write the allowed formats and size limit inside the drop zone; a failed row says why and offers Remove.
- Often placed with [field](field.md), [dialog](dialog.md), [button](button.md), [progress](progress.md).

## When not to use

- Use [composer](composer.md) instead when files are attached to a message for the agent.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `gap`: auto*, none, xs, sm, md, lg, xl.

## Props of `FileUpload`

- `accept`: `string`. Native accept list for the picker.
- `browseLabel`: `ReactNode`, default `browse`. The accent word.
- `disabled`: `boolean`, default `false`. Blocks the picker and drops; disabled fill, edge and text.
- `dragOver`: `boolean`. Forces the drag-over look. Set internally while a file is dragged over the zone; may be controlled for tests.
- `files`: `FileUploadItem[]`, default `[]`. Rows: { id, name, status: "uploading" | "done" | "warning" | "error", progress?: number (0–100), description?: ReactNode, icon?: ReactNode }.
- `hint`: `ReactNode`. Allowed formats and maximum size, written inside the dropzone.
- `label`: `ReactNode`, default `Drop files or`. Text before the accent "browse" word.
- `multiple`: `boolean`, default `true`. Allow several files.
- `uploadLabel`: `string`, default `Upload files`. aria-label of the dropzone button.

## Events

- `onFilesSelected(File[])`: files are dropped on the zone or chosen in the picker
- `onRemove(string)`: a row action is pressed; the payload is the row id (cancel while uploading, remove otherwise)

## Keyboard

- `Enter`: open the file picker (dropzone focused)
- `Space`: open the file picker (dropzone focused)

## Pointer and motion

- pressing the dropzone, or its "browse" word, opens the picker
- dragging files over the dropzone shows the drag-over look; dropping reports them through onFilesSelected
- pressing a row action reports its id through onRemove

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The dropzone is a button (role, tabindex 0, Enter and Space) backed by a visually hidden file input; dragging is an enhancement, never the only path.
- The progress bar carries aria-valuenow (Progress); the meta line carries the text equivalent.
- An error row names the reason in its meta line and keeps a Remove action; colour is not the only signal (file-x icon and text).

## Example

File upload:

```tsx
const rows: Record<FileUploadItem['status'], FileUploadItem> = {
  uploading: {
    id: 'u1',
    name: 'hero-photo.avif',
    status: 'uploading',
    progress: 64,
    description: '2.6 of 4.1 MB, 4s left',
  },
  done: { id: 'd1', name: 'brand-guidelines.pdf', status: 'done', description: '1.2 MB, Uploaded' },
  warning: {
    id: 'w1',
    name: 'pitch-deck.pdf',
    status: 'warning',
    description: 'Uploaded, 2 fonts were replaced.',
  },
  error: {
    id: 'e1',
    name: 'export-final-final.fig',
    status: 'error',
    description: '72 MB is over the 50 MB limit.',
  },
};

const hint = 'PNG, SVG, PDF or Figma file, up to 50 MB';

<div className="grid w-full max-w-[calc(var(--cs-size-dialog-md)+var(--spacing-control-xl))] gap-16">
  <FileUpload hint={hint} files={[rows.uploading, rows.done, rows.warning, rows.error]} />
</div>
```

## Related

Built from [button](button.md), [icon-button](icon-button.md), [loading-indicator](loading-indicator.md), [progress](progress.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
