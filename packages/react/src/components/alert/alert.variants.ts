import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Foundation 2.0 (D6): Alert is the only inline notice. Axes: tone (status), variant, size. One layout: the card / form notice
// (rounded box, grid of icon, body, action and dismiss columns). The page strip (Banner) and the box-less line were removed:
// ghost is the box-less one.
//   variant  outline (default) = the surface with the status -edge border, text ink and the status icon;
//            soft = the -wash fill with -text ink (neutral: surface-muted and text), no edge; buttons inside are soft buttons.
//            subtle = soft with a 1px inside edge in the tone (neutral: border); buttons inside are soft buttons.
//            ghost = no fill and no edge: the status icon in its graphic colour and the message in the status -text ink
//            (neutral: text-secondary); the box keeps the size's height and padding so it lines up with the other variants.
//   size     steps height, padding, type and icon: xs 32, sm 40, md 44, lg 48.
// The classes are literal names so Tailwind sees them.
const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
const EDGE_ALL = {
  neutral: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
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

const GHOST = {
  neutral: 'text-text-secondary',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-danger-text',
  info: 'text-info-text',
} as const;

export const alertVariants: (props?: ({ variant?: "outline" | "soft" | "subtle" | "ghost" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; trailing?: boolean | null | undefined; both?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  // Icon, message and actions align on the first text baseline (D8 §6): a wrapped message keeps the icon on its first
  // line. content-center centres that first line in the min-height, so a one-line alert stays centred.
  'animate-enter grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline content-center rounded-md font-ui',
  {
    variants: {
      variant: { outline: 'bg-surface text-text', subtle: '', soft: '', ghost: 'bg-transparent' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // A trailing xs control (action or dismiss) sits concentric with the corner, so the end padding tightens to 10
      // only when one is present.
      trailing: { true: 'pr-10', false: 'pr-12' },
      // With both an action and a dismiss button the grid needs a fourth column (without an action the third holds the dismiss).
      both: { true: 'grid-cols-[auto_minmax(0,1fr)_auto_auto]', false: '' },
      size: {
        xs: 'min-h-control-lg gap-8 py-6 pl-10 text-small font-medium',
        sm: 'min-h-control-xl gap-8 py-8 pl-12 text-small font-medium',
        md: 'min-h-field-lg gap-10 py-10 pl-12 text-body',
        lg: 'min-h-control-2xl gap-12 py-12 pl-14 text-body',
      },
    },
    compoundVariants: [
      ...TONES.map(tone => ({ variant: 'soft' as const, tone, className: SOFT[tone] })),
      ...TONES.map(tone => ({ variant: 'subtle' as const, tone, className: `${SOFT[tone]} ${subtleEdgeClass[tone]}` })),
      ...TONES.map(tone => ({ variant: 'outline' as const, tone, className: EDGE_ALL[tone] })),
      ...TONES.map(tone => ({ variant: 'ghost' as const, tone, className: GHOST[tone] })),
    ],
    defaultVariants: { variant: 'outline', tone: 'info', trailing: false, both: false, size: 'md' },
  },
);

/** The status icon: the status mark colour on outline and ghost; on soft it takes the -text ink with the message. */
// The icon box carries a zero-width space (alert.tsx) so it has a text baseline: it joins the row's baseline alignment and
// sits centred on the first line of the message.
export const alertIcon: (props?: ({ variant?: "outline" | "soft" | "subtle" | "ghost" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex flex-none items-center justify-center', {
  variants: {
    variant: { outline: '', subtle: 'text-current', soft: 'text-current', ghost: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    // The box is one text line high (h-lh) so its zero-width text and the glyph share the first line's centre.
    size: { xs: 'h-lh w-icon-sm [&_svg]:size-icon-sm', sm: 'h-lh w-icon-md [&_svg]:size-icon-md', md: 'h-lh w-icon-md [&_svg]:size-icon-md', lg: 'h-lh w-icon-lg [&_svg]:size-icon-lg' },
  },
  compoundVariants: [
    { variant: ['outline', 'ghost'], tone: 'neutral', className: 'text-text-tertiary' },
    { variant: ['outline', 'ghost'], tone: 'success', className: 'text-success' },
    { variant: ['outline', 'ghost'], tone: 'warning', className: 'text-warning' },
    { variant: ['outline', 'ghost'], tone: 'danger', className: 'text-danger' },
    { variant: ['outline', 'ghost'], tone: 'info', className: 'text-info' },
  ],
  defaultVariants: { variant: 'outline', tone: 'info', size: 'md' },
});

/** The message: a <b> lead-in is semibold. */
export const alertBody = '[&_b]:font-semibold';

/**
 * The dismiss slot: centred on the whole alert (align-self center), not on the first text line. With one line of text the
 * button lines up with it; with a title and a description it sits at the middle of the content block. The box is one text
 * line high so the taller xs button overflows into the padding and never adds height to the row (the text stays centred).
 */
export const alertDismiss = 'inline-flex h-lh flex-none items-center justify-center self-center';

export type AlertVariantProps = Pick<VariantProps<typeof alertVariants>, 'tone' | 'variant' | 'size'>;
