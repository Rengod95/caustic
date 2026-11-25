import { cva, type VariantProps } from 'class-variance-authority';

// Common props (lib/common-props.ts): radius, shadow and size on the root (size steps the gap between the dropzone and
// the list; the rows and actions keep their size); tone and variant on the dropzone, the part's call to action.
export const fileUploadVariants = cva('grid min-w-0 gap-16', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-20' },
  },
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md' },
});

// The dashed edge is an outline (inside the box, no layout shift), never a border.
// Neutral outline emphasis: hover and drag-over add the neutral hover fill and step the edge to border-strong (6 → 7).
// Disabled is a colour (disabled fill, edge and text), not opacity.
// Drag-over on the neutral zone is the accent drop target (owner 2026-10-27, proposal B): accent.tint fill and
// accent.border-strong dashes, a stronger signal than the neutral hover.
export const dropzoneVariants = cva([
  'group grid cursor-pointer justify-items-center gap-8 rounded-md px-16 py-28 text-center text-body text-text',
  'outline-[1.5px] outline-dashed outline-border-strong -outline-offset-[1.5px]',
  'transition-control',
  'focus-visible:shadow-focus',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:outline-border-subtle',
  'data-[disabled]:[&_[data-slot^=file-upload-dropzone-]]:text-text-disabled',
], {
  // outline (default) is today's dashed neutral target. A tone colours the dashes, the hover / drag tint and the browse
  // word; soft fills the zone (no dashes until a drag), ghost drops the dashes, solid inverts it (neutral: the selected
  // utility; a tone: its solid fill with every text role re-pointed to the on colour). Disabled stays a colour.
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    // The neutral hover and drag fill live on the non-solid variants, so a solid zone never hovers out of its emphasis.
    variant: {
      solid: '',
      soft: 'hover:bg-fill-hover data-[dragging]:bg-fill-hover',
      outline: 'hover:bg-fill-hover hover:outline-border-strong data-[dragging]:bg-fill-hover data-[dragging]:outline-border-strong',
      ghost: 'hover:bg-fill-hover data-[dragging]:bg-fill-hover',
    },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'selected bg-surface-inverse outline-transparent hover:bg-surface-inverse hover:outline-transparent data-[dragging]:bg-surface-inverse data-[dragging]:outline-transparent' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse outline-transparent hover:bg-surface-inverse hover:outline-transparent data-[dragging]:bg-surface-inverse data-[dragging]:outline-transparent [--color-text:var(--cs-color-text-inverse)] [--color-text-secondary:var(--cs-color-text-inverse)] [--color-text-tertiary:var(--cs-color-text-inverse)] [--color-text:var(--cs-color-text-inverse)]' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on outline-transparent hover:bg-success-solid hover:outline-transparent data-[dragging]:bg-success-solid data-[dragging]:outline-transparent [--color-text:var(--cs-color-success-on)] [--color-text-secondary:var(--cs-color-success-on)] [--color-text-tertiary:var(--cs-color-success-on)] [--color-text:var(--cs-color-success-on)]' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on outline-transparent hover:bg-warning-solid hover:outline-transparent data-[dragging]:bg-warning-solid data-[dragging]:outline-transparent [--color-text:var(--cs-color-warning-on)] [--color-text-secondary:var(--cs-color-warning-on)] [--color-text-tertiary:var(--cs-color-warning-on)] [--color-text:var(--cs-color-warning-on)]' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on outline-transparent hover:bg-danger-solid hover:outline-transparent data-[dragging]:bg-danger-solid data-[dragging]:outline-transparent [--color-text:var(--cs-color-danger-on)] [--color-text-secondary:var(--cs-color-danger-on)] [--color-text-tertiary:var(--cs-color-danger-on)] [--color-text:var(--cs-color-danger-on)]' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on outline-transparent hover:bg-info-solid hover:outline-transparent data-[dragging]:bg-info-solid data-[dragging]:outline-transparent [--color-text:var(--cs-color-info-on)] [--color-text-secondary:var(--cs-color-info-on)] [--color-text-tertiary:var(--cs-color-info-on)] [--color-text:var(--cs-color-info-on)]' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse outline-transparent hover:bg-surface-inverse hover:outline-transparent data-[dragging]:bg-surface-inverse data-[dragging]:outline-transparent [--color-text:var(--cs-color-text-inverse)] [--color-text-secondary:var(--cs-color-text-inverse)] [--color-text-tertiary:var(--cs-color-text-inverse)] [--color-text:var(--cs-color-text-inverse)]' },
    { variant: 'soft', tone: 'neutral', className: 'bg-bg-sunken outline-transparent hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong' },
    { variant: 'outline', tone: 'neutral', className: 'data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted outline-transparent hover:bg-surface-muted hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text)]' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash outline-transparent hover:bg-success-wash hover:outline-transparent data-[dragging]:bg-success-wash data-[dragging]:outline-success-edge [--color-text:var(--cs-color-success-text)]' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash outline-transparent hover:bg-warning-wash hover:outline-transparent data-[dragging]:bg-warning-wash data-[dragging]:outline-warning-edge [--color-text:var(--cs-color-warning-text)]' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash outline-transparent hover:bg-danger-wash hover:outline-transparent data-[dragging]:bg-danger-wash data-[dragging]:outline-danger-edge [--color-text:var(--cs-color-danger-text)]' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash outline-transparent hover:bg-info-wash hover:outline-transparent data-[dragging]:bg-info-wash data-[dragging]:outline-info-edge [--color-text:var(--cs-color-info-text)]' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted outline-transparent hover:bg-surface-muted hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text-secondary)]' },
    { variant: 'outline', tone: 'accent', className: 'outline-border hover:bg-surface-muted hover:outline-border-strong data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text)]' },
    { variant: 'outline', tone: 'success', className: 'outline-success-edge hover:bg-success-wash hover:outline-success-edge data-[dragging]:bg-success-wash data-[dragging]:outline-success-edge [--color-text:var(--cs-color-success-text)]' },
    { variant: 'outline', tone: 'warning', className: 'outline-warning-edge hover:bg-warning-wash hover:outline-warning-edge data-[dragging]:bg-warning-wash data-[dragging]:outline-warning-edge [--color-text:var(--cs-color-warning-text)]' },
    { variant: 'outline', tone: 'danger', className: 'outline-danger-edge hover:bg-danger-wash hover:outline-danger-edge data-[dragging]:bg-danger-wash data-[dragging]:outline-danger-edge [--color-text:var(--cs-color-danger-text)]' },
    { variant: 'outline', tone: 'info', className: 'outline-info-edge hover:bg-info-wash hover:outline-info-edge data-[dragging]:bg-info-wash data-[dragging]:outline-info-edge [--color-text:var(--cs-color-info-text)]' },
    { variant: 'outline', tone: 'agent', className: 'outline-border hover:bg-surface-muted hover:outline-border-strong data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text-secondary)]' },
    { variant: 'ghost', tone: 'neutral', className: 'outline-transparent hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong' },
    { variant: 'ghost', tone: 'accent', className: 'outline-transparent hover:bg-surface-muted hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text)]' },
    { variant: 'ghost', tone: 'success', className: 'outline-transparent hover:bg-success-wash hover:outline-transparent data-[dragging]:bg-success-wash data-[dragging]:outline-success-edge [--color-text:var(--cs-color-success-text)]' },
    { variant: 'ghost', tone: 'warning', className: 'outline-transparent hover:bg-warning-wash hover:outline-transparent data-[dragging]:bg-warning-wash data-[dragging]:outline-warning-edge [--color-text:var(--cs-color-warning-text)]' },
    { variant: 'ghost', tone: 'danger', className: 'outline-transparent hover:bg-danger-wash hover:outline-transparent data-[dragging]:bg-danger-wash data-[dragging]:outline-danger-edge [--color-text:var(--cs-color-danger-text)]' },
    { variant: 'ghost', tone: 'info', className: 'outline-transparent hover:bg-info-wash hover:outline-transparent data-[dragging]:bg-info-wash data-[dragging]:outline-info-edge [--color-text:var(--cs-color-info-text)]' },
    { variant: 'ghost', tone: 'agent', className: 'outline-transparent hover:bg-surface-muted hover:outline-transparent data-[dragging]:bg-surface-muted data-[dragging]:outline-border-strong [--color-text:var(--cs-color-text-secondary)]' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline' },
});

/** The upload glyph alone, no tile (owner 2026-10-27): 20px, secondary; disabled.text when disabled. */
export const dropzoneIconVariants = cva('inline-flex text-text-secondary group-data-[disabled]:text-text-disabled [&_svg]:size-icon-lg');

/** File rows are opaque surface.base (owner 2026-10-27, proposal A: no translucent fills) with the same hairline. */
export const fileItemVariants = cva(
  // A row that is leaving (data-state closed) plays the exit and takes no input.
  'grid grid-cols-[auto_1fr_auto] items-center gap-10 rounded-md bg-surface py-10 pl-12 pr-10 data-[state=closed]:pointer-events-none data-[state=closed]:animate-exit',
  {
    variants: {
      status: {
        done: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        uploading: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        warning: 'shadow-[0_0_0_1px_var(--cs-color-warning-edge)]',
        error: 'shadow-[0_0_0_1px_var(--cs-color-danger-edge)]',
      },
      // enter: the file was added after the list mounted; the files of the first paint do not rise.
      enter: { true: 'animate-rise', false: '' },
    },
    defaultVariants: { status: 'done', enter: false },
  },
);
export type FileItemVariantProps = VariantProps<typeof fileItemVariants>;

/** The 32px file-type tile: neutral.track / secondary; a failed file danger.soft / danger.text, a warning warning.soft / warning.text (owner 2026-10-27, proposal C). */
export const fileItemIconVariants = cva('grid size-control-lg place-items-center rounded-sm [&_svg]:size-icon-sm', {
  variants: {
    status: {
      done: 'bg-fill-pressed text-text-secondary', uploading: 'bg-fill-pressed text-text-secondary',
      warning: 'bg-warning-wash text-warning-text', error: 'bg-danger-wash text-danger-text',
    },
  },
  defaultVariants: { status: 'done' },
});
