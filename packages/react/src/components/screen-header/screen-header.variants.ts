import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). One row of parts, centred on the line (items-center). The title group (title and meta) sits on the
// text baseline. Controls and action are flex-none and keep their size (Button and IconButton md, SegmentedControl sm,
// Select xs: all 32px).
//   fixed  (default) the title group takes the free width; the title shrinks and truncates; the controls keep their size.
//   flow   the title never shrinks; the controls take the end of the line, or drop to a second line on a narrow width.
// The band follows SectionHeader (solid, subtle, soft, outline; ghost = no band). Unlike SectionHeader the band adds no
// padding: the min height gives the room, so a 32px control sits centred with 4, 8 or 12px above and below it.
// divided draws the shadow-divider line under the header (a 1px line below the bottom edge, no padding added).

/** The soft face for each tone (neutral: surface-muted). */
const wash: Record<Tone2, string> = {
  neutral: 'bg-surface-muted',
  success: 'bg-success-wash',
  warning: 'bg-warning-wash',
  danger: 'bg-danger-wash',
  info: 'bg-info-wash',
};

/** The radius of a band. Containers take no full corner (D8). */
const blockRadiusClass: Record<BlockRadius2, string> = {
  none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl',
};

export const screenHeaderVariants = cva('flex w-full min-w-0 items-center font-ui', {
  variants: {
    size: {
      sm: 'min-h-40 gap-x-8 px-12',
      md: 'min-h-48 gap-x-8 px-16',
      lg: 'min-h-56 gap-x-12 px-16',
    },
    layout: {
      fixed: '',
      flow: 'flex-wrap gap-y-6 py-6',
    },
    divided: { true: 'shadow-divider', false: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      solid: 'bg-surface-raised',
      subtle: '',
      soft: '',
      outline: '',
      ghost: '',
    },
    radius: blockRadiusClass,
  },
  compoundVariants: [
    { variant: 'soft', tone: 'neutral', className: wash.neutral },
    { variant: 'soft', tone: 'success', className: wash.success },
    { variant: 'soft', tone: 'warning', className: wash.warning },
    { variant: 'soft', tone: 'danger', className: wash.danger },
    { variant: 'soft', tone: 'info', className: wash.info },
    { variant: 'subtle', tone: 'neutral', className: `${wash.neutral} ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `${wash.success} ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `${wash.warning} ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `${wash.danger} ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `${wash.info} ${subtleEdgeClass.info}` },
    { variant: 'outline', tone: 'neutral', className: subtleEdgeClass.neutral },
    { variant: 'outline', tone: 'success', className: subtleEdgeClass.success },
    { variant: 'outline', tone: 'warning', className: subtleEdgeClass.warning },
    { variant: 'outline', tone: 'danger', className: subtleEdgeClass.danger },
    { variant: 'outline', tone: 'info', className: subtleEdgeClass.info },
  ],
  defaultVariants: { size: 'md', layout: 'fixed', divided: false, tone: 'neutral', variant: 'ghost', radius: 'none' },
});

/** Start and lead keep their size; the expand button and the tab strip share the start slot. */
export const screenHeaderStart = cva('flex min-w-0 flex-none items-center gap-8');
export const screenHeaderLead = cva('flex flex-none items-center');

/** The title group: fixed takes the free width (and may shrink); flow keeps the title whole. */
export const screenHeaderTitleGroup = cva('flex items-baseline gap-8', {
  variants: { layout: { fixed: 'min-w-0 flex-1', flow: 'shrink-0' } },
  defaultVariants: { layout: 'fixed' },
});

/** The title. Mixed text sizes share the baseline (the group). size steps the type; hidden keeps it for screen readers. */
export const screenHeaderTitle = cva('text-text', {
  variants: {
    size: {
      sm: 'text-body font-medium',
      md: 'text-title-sm font-medium',
      lg: 'text-title-lg font-semibold',
    },
    layout: { fixed: 'min-w-0 truncate', flow: 'shrink-0' },
    hidden: { true: 'sr-only', false: '' },
  },
  defaultVariants: { size: 'md', layout: 'fixed', hidden: false },
});

/** The muted meta text after the title. */
export const screenHeaderMeta = cva('text-small text-text-tertiary', {
  variants: { layout: { fixed: 'min-w-0 truncate', flow: 'shrink-0 whitespace-nowrap' } },
  defaultVariants: { layout: 'fixed' },
});

/** Controls and action: flex-none, items centred, 8px apart. push moves the first trailing slot to the end of the line in flow. */
export const screenHeaderSlot = cva('flex flex-none items-center gap-8', {
  variants: { push: { true: 'ms-auto', false: '' } },
  defaultVariants: { push: false },
});
