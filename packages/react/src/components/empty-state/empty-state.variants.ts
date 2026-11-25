import { cva, type VariantProps } from 'class-variance-authority';

// Empty state (FOUNDATION 2.0, D8). Three groups stacked one gap apart: the mark (icon tile or media), the text (title and
// description) and the actions. Tone and variant colour only the icon tile, the one emphasis of the region.
// variant (strongest first, D8 2-1): solid, subtle, soft, outline, ghost are the tile emphasis. dashed is component-specific:
// it is the default and names the empty region's own look, a soft tile in the dashed outline, which no status value draws.
// It sits last because it is a surface, not an emphasis. soft and dashed draw the same tile; surface="none" drops the outline.
// The surface axis (dashed | none) and the mark, icon and media slots are one-off props; the agent preset (orb, serif voice,
// canvas dot grid) is gone with the agent tone.
export const emptyStateVariants = cva('animate-enter w-full', {
  variants: {
    // block = the centred stack (default); line = one dashed row: icon, text and actions on a single line (C12 EmptyLine, gap #8).
    layout: {
      block: 'grid justify-items-center px-16 text-center',
      line: 'flex flex-wrap items-center text-start',
    },
    // dashed = 1px dashed border-strong outline inside the edge; none = no outline or fill.
    surface: {
      dashed: 'outline-1 -outline-offset-1 outline-dashed outline-border-strong',
      none: '',
    },
    // Block radius (container): full is not offered.
    radius: {
      none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl',
    },
    // Padding and the gap between the groups (mark, text, actions) step with the size; md is the empty page, sm an empty
    // list result, xs an inline empty region, lg a hero.
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { layout: 'block', size: 'xs', className: 'gap-8 px-12 py-12' },
    { layout: 'block', size: 'sm', className: 'gap-12 py-20' },
    { layout: 'block', size: 'md', className: 'gap-16 py-28' },
    { layout: 'block', size: 'lg', className: 'gap-20 py-40' },
    // Line: min height 40 / 44 / 48 / 48; md is the one-row dashed line of the Fresnel craft sections.
    { layout: 'line', size: 'xs', className: 'min-h-control-xl gap-8 px-12 py-6' },
    { layout: 'line', size: 'sm', className: 'min-h-field-lg gap-10 px-14 py-8' },
    { layout: 'line', size: 'md', className: 'min-h-control-2xl gap-12 px-16 py-8' },
    { layout: 'line', size: 'lg', className: 'min-h-control-2xl gap-12 px-16 py-14' },
  ],
  defaultVariants: { layout: 'block', surface: 'dashed', radius: 'md', size: 'md' },
});

// The icon tile: a square box centred on its glyph (D8 6). Glyph is half the tile: icon-md in 32, icon-lg in 40, icon-xl in 48.
export const emptyStateIcon = cva('inline-flex flex-none items-center justify-center rounded-md bg-fill-pressed text-text-secondary', {
  variants: {
    size: {
      xs: 'size-control-lg [&_svg]:size-icon-md',
      sm: 'size-control-xl [&_svg]:size-icon-lg',
      md: 'size-control-2xl [&_svg]:size-icon-xl',
      lg: 'size-control-2xl [&_svg]:size-icon-xl',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    // dashed is the soft tile (the default look of the empty region).
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '', dashed: '' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    { variant: 'subtle', tone: 'neutral', className: 'inset-ring inset-ring-border' },
    { variant: 'subtle', tone: 'success', className: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge' },
    { variant: 'subtle', tone: 'warning', className: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge' },
    { variant: 'subtle', tone: 'danger', className: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge' },
    { variant: 'subtle', tone: 'info', className: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge' },
    { variant: ['soft', 'dashed'], tone: 'success', className: 'bg-success-wash text-success-text' },
    { variant: ['soft', 'dashed'], tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { variant: ['soft', 'dashed'], tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { variant: ['soft', 'dashed'], tone: 'info', className: 'bg-info-wash text-info-text' },
    { variant: 'outline', tone: 'neutral', className: 'bg-transparent inset-ring inset-ring-border' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent text-success-text inset-ring inset-ring-success-edge' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent text-warning-text inset-ring inset-ring-warning-edge' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent text-danger-text inset-ring inset-ring-danger-edge' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent text-info-text inset-ring inset-ring-info-edge' },
    { variant: 'ghost', tone: 'neutral', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'success', className: 'bg-transparent text-success-text' },
    { variant: 'ghost', tone: 'warning', className: 'bg-transparent text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: 'bg-transparent text-danger-text' },
    { variant: 'ghost', tone: 'info', className: 'bg-transparent text-info-text' },
  ],
  defaultVariants: { size: 'md', tone: 'neutral', variant: 'dashed' },
});

/** The title: sans in the root ink. md is one step up from title-sm (owner 2026-10-27); lg follows; xs keeps the list step. */
export const emptyStateTitle = cva('text-text', {
  variants: {
    size: { xs: 'text-body font-medium', sm: 'text-title-sm', md: 'text-title-sm', lg: 'text-title-lg' },
  },
  defaultVariants: { size: 'md' },
});

/** Reason and next step: secondary body text at 40ch. */
export const emptyStateDescription = cva('m-0 max-w-[40ch] text-body text-text-secondary');

/** Title and description: one group, tighter than the gap between the groups. */
export const emptyStateText = cva('grid justify-items-center', {
  variants: { size: { xs: 'gap-2', sm: 'gap-4', md: 'gap-4', lg: 'gap-6' } },
  defaultVariants: { size: 'md' },
});

/** Media in place of the tile: icons and images in a centred row. Icons take text-secondary at the size's icon step. */
export const emptyStateMedia = cva('flex items-center justify-center text-text-secondary', {
  variants: {
    size: {
      xs: 'gap-6 [&_img]:max-h-control-md [&_svg]:size-icon-md',
      sm: 'gap-8 [&_img]:max-h-control-lg [&_svg]:size-icon-lg',
      md: 'gap-8 [&_img]:max-h-control-2xl [&_svg]:size-icon-xl',
      lg: 'gap-12 [&_img]:max-h-control-2xl [&_svg]:size-icon-xl',
    },
  },
  defaultVariants: { size: 'md' },
});

/** One to three buttons, centred, wrapping, 8px gap. */
export const emptyStateActions = cva('flex flex-wrap items-center justify-center gap-8');

export type EmptyStateVariantProps = VariantProps<typeof emptyStateVariants>;

/** Line layout: the glyph in a 16px centred box, tertiary. */
export const emptyStateLineIcon = cva('inline-flex size-icon-md flex-none items-center justify-center text-text-tertiary [&_svg]:size-icon-md');

/** Line layout: the statement in text-secondary body, the description after it in tertiary small text; the group takes the free width. */
export const emptyStateLineText = cva('flex min-w-0 flex-1 flex-wrap items-baseline gap-x-8 text-body text-text-secondary');
