import { cva, type VariantProps } from 'class-variance-authority';
import { gapClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// FileUpload has no tone, variant, radius or shadow: the dropzone is always the ghost look and a row's status is a row
// prop (FileUploadItem.status). gap spaces the dropzone from the list.
export const fileUploadVariants: (props?: ({ gap?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "auto" | null | undefined } & ClassProp) | undefined) => string = cva('grid min-w-0', {
  variants: { gap: gapClass },
  compoundVariants: [{ gap: 'auto', className: 'gap-16' }],
  defaultVariants: { gap: 'auto' },
});

// The ghost dropzone: no fill. Its dashed edge is an outline (inside the box, no layout shift), border.default at rest so the target
// is still found, border-strong with the hover fill on hover, and on drag-over the fill and the strongest edge.
// Disabled is a colour (disabled text and edge), not opacity.
export const dropzoneVariants: (props?: ClassProp | undefined) => string = cva([
  'group grid cursor-pointer justify-items-center gap-6 rounded-lg px-16 py-24 text-center text-body text-text',
  'outline-[1.5px] outline-dashed outline-border -outline-offset-[1.5px]',
  'transition-control',
  'hover:bg-fill-hover hover:outline-border-strong',
  'data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong',
  'focus-visible:shadow-focus',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-transparent data-[disabled]:text-text-disabled data-[disabled]:outline-border-subtle',
  'data-[disabled]:[&_[data-slot^=file-upload-dropzone-]]:text-text-disabled',
]);

/** The upload glyph alone, no tile (owner 2026-10-27): 20px, secondary; disabled.text when disabled. */
export const dropzoneIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex text-text-secondary transition-transform duration-base motion-reduce:transition-none group-hover:-translate-y-2 group-data-[dragging]:-translate-y-2 group-data-[disabled]:text-text-disabled [&_svg]:size-icon-lg');

/** File rows are opaque surface.base (owner 2026-10-27, proposal A: no translucent fills) with the same hairline. */
export const fileItemVariants: (props?: ({ status?: "error" | "warning" | "done" | "uploading" | null | undefined; enter?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  // A row that is leaving (data-state closed) plays the exit and takes no input.
  'grid grid-cols-[auto_1fr_auto] items-center gap-10 rounded-md bg-surface py-10 pl-12 pr-10 data-[state=closed]:pointer-events-none data-[state=closed]:animate-exit',
  {
    variants: {
      status: {
        done: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        uploading: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        warning: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
        error: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
      },
      // enter: the file was added after the list mounted; the files of the first paint do not rise.
      enter: { true: 'animate-rise', false: '' },
    },
    defaultVariants: { status: 'done', enter: false },
  },
);
export type FileItemVariantProps = VariantProps<typeof fileItemVariants>;

/** The 32px file-type tile: neutral.track / secondary; a failed file danger.soft / danger.text, a warning warning.soft / warning.text (owner 2026-10-27, proposal C). */
export const fileItemIconVariants: (props?: ({ status?: "error" | "warning" | "done" | "uploading" | null | undefined } & ClassProp) | undefined) => string = cva('grid size-control-lg place-items-center rounded-sm [&_svg]:size-icon-sm', {
  variants: {
    status: {
      done: 'bg-fill-pressed text-text-secondary', uploading: 'bg-fill-pressed text-text-secondary',
      warning: 'bg-warning-wash text-warning-text', error: 'bg-danger-wash text-danger-text',
    },
  },
  defaultVariants: { status: 'done' },
});
