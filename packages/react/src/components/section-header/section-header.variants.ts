import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). ghost (default) = no band: the header is plain type. The other four give the header a band with
// 12px / 10px padding:
//   solid   = the raised surface (surface-raised), no edge;
//   subtle  = the soft face (tone wash; neutral surface-muted) with a 1px tone edge (subtleEdgeClass);
//   soft    = the soft face only;
//   outline = no face, a 1px tone edge (neutral: border).
// tone colours the soft, subtle and outline bands. The eyebrow and the title stay ink for every tone (text-tertiary, text).
// radius rounds the band only and is none by default. size steps the title and the description. divided draws the
// divider token (shadow-divider) under the header and keeps 12px below it.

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

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys.

/** accent and agent have no 2.0 name: they read as neutral. */
export type LegacySectionHeaderTone = 'accent' | 'agent';
/** 1.0 radius names with no 2.0 name, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl, full→xl). */
export type LegacySectionHeaderRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** 1.0 elevations. The header has no elevation any more, so these are accepted and ignored. */
export type LegacySectionHeaderShadow = '1' | '2' | '3' | '4' | '5';

export function toSectionHeaderTone(tone: Tone2 | LegacySectionHeaderTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

export function toSectionHeaderRadius(radius: BlockRadius2 | LegacySectionHeaderRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

export const sectionHeaderVariants = cva('flex w-full', {
  variants: {
    divided: { true: 'pb-12 shadow-divider', false: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      ghost: '',
      solid: 'bg-surface-raised px-12 py-10',
      subtle: 'px-12 py-10',
      soft: 'px-12 py-10',
      outline: 'px-12 py-10',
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
  defaultVariants: { divided: false, tone: 'neutral', variant: 'ghost', radius: 'none' },
});

/** The kicker: always muted (text-tertiary), uppercase caption type. */
export const sectionHeaderEyebrow = cva('font-ui text-caption font-medium uppercase text-text-tertiary');

export const sectionHeaderTitle = cva('font-ui text-text text-balance', {
  variants: { size: { xs: 'text-title-sm', sm: 'text-title-sm', md: 'text-title-sm', lg: 'text-title-lg' } },
  defaultVariants: { size: 'md' },
});

export const sectionHeaderDescription = cva('max-w-[60ch] font-ui text-text-secondary', {
  variants: { size: { xs: 'text-small', sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'md' },
});

/** The count after the title: regular weight, text-tertiary, one step below the title on the same baseline. */
export const sectionHeaderCount = cva('flex-none font-ui font-normal text-text-tertiary', {
  variants: { size: { xs: 'text-small', sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'md' },
});
