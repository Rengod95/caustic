import { cva } from 'class-variance-authority';
import type { Tone } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Alert emphasis tiers: outline (default, matte surface + status edge) or soft (tinted status wash). */
export type AlertVariant = 'soft' | 'outline';

// Foundation 2.0 (D6): Alert is the only inline notice. Axes: tone (status), variant, size. One layout: the card / form notice
// (rounded box, grid of icon, body, action and dismiss columns).
//   variant  outline (default) = the surface with the status -edge border, text ink and the status icon;
//            soft = the -wash fill with -text ink (neutral: surface-muted and text), no edge; buttons inside are soft buttons.
//   size     steps height, padding, type and icon: xs 32, sm 40, md 44, lg 48.
// The classes are literal names so Tailwind sees them.
const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
const EDGE_ALL = {
  neutral: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  success: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
  warning: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
  danger: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
  info: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
} as const;
const SOFT = {
  neutral: 'bg-surface-muted text-text',
  success: 'bg-success-wash text-success-text',
  warning: 'bg-warning-wash text-warning-text',
  danger: 'bg-danger-wash text-danger-text',
  info: 'bg-info-wash text-info-text',
} as const;

type AlertVariantAxes = {
  variant?: AlertVariant;
  tone?: Tone;
  trailing?: boolean;
  both?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

export const alertVariants: VariantFn<AlertVariantAxes> = cva(
  // Icon, message and actions align on the first text baseline (D8 §6): a wrapped message keeps the icon on its first
  // line. content-center centres that first line in the min-height, so a one-line alert stays centred.
  'animate-enter grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline content-center rounded-md font-ui',
  {
    variants: {
      variant: { outline: 'bg-surface text-text', soft: '' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // A trailing xs control (action or dismiss) sits concentric with the corner, so the end padding tightens
      // only when one is present (handled in compoundVariants per size).
      trailing: { true: '', false: '' },
      // With both an action and a dismiss button the grid needs a fourth column (without an action the third holds the dismiss).
      both: { true: 'grid-cols-[auto_minmax(0,1fr)_auto_auto]', false: '' },
      size: {
        xs: 'min-h-control-lg gap-8 py-8 pl-12 text-small',
        sm: 'min-h-control-xl gap-12 py-12 pl-16 text-small',
        md: 'min-h-48 gap-12 py-16 pl-16 text-body',
        lg: 'min-h-56 gap-16 py-24 pl-24 text-body',
      },
    },
    compoundVariants: [
      ...TONES.map((tone) => ({ variant: 'soft' as const, tone, className: SOFT[tone] })),
      ...TONES.map((tone) => ({ variant: 'outline' as const, tone, className: EDGE_ALL[tone] })),
      { size: 'xs', trailing: false, className: 'pr-12' },
      { size: 'xs', trailing: true, className: 'pr-8' },
      { size: 'sm', trailing: false, className: 'pr-16' },
      { size: 'sm', trailing: true, className: 'pr-12' },
      { size: 'md', trailing: false, className: 'pr-16' },
      { size: 'md', trailing: true, className: 'pr-12' },
      { size: 'lg', trailing: false, className: 'pr-24' },
      { size: 'lg', trailing: true, className: 'pr-16' },
    ],
    defaultVariants: { variant: 'outline', tone: 'info', trailing: false, both: false, size: 'md' },
  },
);

type AlertIconVariantAxes = {
  variant?: AlertVariant;
  tone?: Tone;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/** The status icon: the status mark colour on outline; on soft it takes the -text ink with the message. */
// The icon box carries a zero-width space (alert.tsx) so it has a text baseline: it joins the row's baseline alignment and
// sits centred on the first line of the message.
export const alertIcon: VariantFn<AlertIconVariantAxes> = cva(
  'inline-flex flex-none items-center justify-center',
  {
    variants: {
      variant: { outline: '', soft: 'text-current' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // The box is one text line high (h-lh) so its zero-width text and the glyph share the first line's centre.
      size: {
        xs: 'h-lh w-icon-sm [&_svg]:size-icon-sm',
        sm: 'h-lh w-icon-md [&_svg]:size-icon-md',
        md: 'h-lh w-icon-md [&_svg]:size-icon-md',
        lg: 'h-lh w-icon-lg [&_svg]:size-icon-lg',
      },
    },
    compoundVariants: [
      { variant: 'outline', tone: 'neutral', className: 'text-text-tertiary' },
      { variant: 'outline', tone: 'success', className: 'text-success' },
      { variant: 'outline', tone: 'warning', className: 'text-warning' },
      { variant: 'outline', tone: 'danger', className: 'text-danger' },
      { variant: 'outline', tone: 'info', className: 'text-info' },
    ],
    defaultVariants: { variant: 'outline', tone: 'info', size: 'md' },
  },
);

/** The message: a <b> lead-in is medium (balanced if block); body copy wraps cleanly at body measure. */
export const alertBody = 'max-w-measure-body text-pretty [&_b]:font-medium [&_b]:text-balance';

/**
 * The dismiss slot: centred on the whole alert (align-self center), not on the first text line. With one line of text the
 * button lines up with it; with a title and a description it sits at the middle of the content block. The box is one text
 * line high so the taller xs button overflows into the padding and never adds height to the row (the text stays centred).
 */
export const alertDismiss = 'inline-flex h-lh flex-none items-center justify-center self-center';
