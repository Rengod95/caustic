import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0 (D6): Alert is the only inline notice. Axes: tone (status), variant, layout, size.
//   variant  outline (default) = the surface with the status -edge border, text ink and the status icon;
//            soft = the -wash fill with -text ink (neutral: surface-muted and text), no edge; buttons inside are soft buttons.
//            subtle = soft with a 1px inside edge in the tone (neutral: border); buttons inside are soft buttons.
//   layout   inline (default) = the card / form notice: rounded box, three-column grid, ui-dense, md 44;
//            page = a strip across the region (the former Banner): full-width flex row, no radius and only the bottom edge, md 48.
//   line     (gap #9, P2 InlineStatus) = one result or problem line with no box: flex row, no fill, edge or radius, the status icon
//            in its graphic colour and the message in the status -text ink (neutral: text-secondary). variant does not apply.
//   size     steps height, padding, type and icon per layout.
// The classes are literal names so Tailwind sees them.
const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
const EDGE_ALL = {
  neutral: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
  success: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
  warning: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
  danger: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
  info: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
} as const;
const EDGE_BOTTOM = {
  neutral: 'shadow-[inset_0_-1px_0_var(--cs-color-border-strong)]',
  success: 'shadow-[inset_0_-1px_0_var(--cs-color-success-edge)]',
  warning: 'shadow-[inset_0_-1px_0_var(--cs-color-warning-edge)]',
  danger: 'shadow-[inset_0_-1px_0_var(--cs-color-danger-edge)]',
  info: 'shadow-[inset_0_-1px_0_var(--cs-color-info-edge)]',
} as const;
const SOFT = {
  neutral: 'bg-surface-muted text-text',
  success: 'bg-success-wash text-success-text',
  warning: 'bg-warning-wash text-warning-text',
  danger: 'bg-danger-wash text-danger-text',
  info: 'bg-info-wash text-info-text',
} as const;

const LINE = {
  neutral: 'text-text-secondary',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-danger-text',
  info: 'text-info-text',
} as const;
const BOXED: ('inline' | 'page')[] = ['inline', 'page'];

export const alertVariants = cva(
  // Icon, message and actions align on the first text baseline (D8 §6): a wrapped message keeps the icon on its first
  // line. content-center centres that first line in the min-height, so a one-line alert stays centred.
  'animate-enter items-baseline content-center font-ui',
  {
    variants: {
      variant: { outline: '', subtle: '', soft: '' },
      layout: { inline: 'grid grid-cols-[auto_minmax(0,1fr)_auto] rounded-md', page: 'flex w-full flex-wrap rounded-none', line: 'flex flex-wrap rounded-none bg-transparent' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // A trailing xs control (action or dismiss) sits concentric with the corner, so the end padding tightens
      // (inline 10, page 8) only when one is present. Classes per layout in compoundVariants.
      trailing: { true: '', false: '' },
      // Inline with both an action and a dismiss button needs a fourth grid column.
      dismissible: { true: '', false: '' },
      // Size steps per layout in compoundVariants: inline xs 32 · sm 40 · md 44 · lg 48; page xs 32 · sm 40 · md 48 · lg 48 ui-lg.
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { layout: 'inline', size: 'xs', className: 'min-h-control-lg gap-8 py-6 pl-10 text-small font-medium' },
      { layout: 'inline', size: 'sm', className: 'min-h-control-xl gap-8 py-8 pl-12 text-small font-medium' },
      { layout: 'inline', size: 'md', className: 'min-h-field-lg gap-10 py-10 pl-12 text-body' },
      { layout: 'inline', size: 'lg', className: 'min-h-control-2xl gap-12 py-12 pl-14 text-body' },
      { layout: 'page', size: 'xs', className: 'min-h-control-lg gap-8 py-4 pl-10 text-small font-medium' },
      { layout: 'page', size: 'sm', className: 'min-h-control-xl gap-10 py-6 pl-12 text-small font-medium' },
      { layout: 'page', size: 'md', className: 'min-h-control-2xl gap-12 py-8 pl-14 text-body' },
      { layout: 'page', size: 'lg', className: 'min-h-control-2xl gap-12 py-12 pl-16 text-body font-medium' },
      { layout: 'line', size: 'xs', className: 'gap-6 text-small' },
      { layout: 'line', size: 'sm', className: 'gap-6 text-small' },
      { layout: 'line', size: 'md', className: 'gap-8 text-body' },
      { layout: 'line', size: 'lg', className: 'gap-8 text-body' },
      ...TONES.map(tone => ({ layout: 'line' as const, tone, className: LINE[tone] })),
      { variant: 'outline', layout: BOXED, className: 'bg-surface text-text' },
      { layout: 'inline', trailing: true, className: 'pr-10' },
      { layout: 'inline', trailing: false, className: 'pr-12' },
      { layout: 'page', trailing: true, className: 'pr-8' },
      { layout: 'page', trailing: false, className: 'pr-14' },
      { layout: 'inline', dismissible: true, className: 'grid-cols-[auto_minmax(0,1fr)_auto_auto]' },
      ...TONES.map(tone => ({ variant: 'soft' as const, layout: BOXED, tone, className: SOFT[tone] })),
      ...TONES.map(tone => ({ variant: 'subtle' as const, layout: BOXED, tone, className: `${SOFT[tone]} ${subtleEdgeClass[tone]}` })),
      ...TONES.map(tone => ({ variant: 'outline' as const, layout: 'inline' as const, tone, className: EDGE_ALL[tone] })),
      ...TONES.map(tone => ({ layout: 'page' as const, tone, className: EDGE_BOTTOM[tone] })),
    ],
    defaultVariants: { variant: 'outline', tone: 'info', layout: 'inline', trailing: false, dismissible: false, size: 'md' },
  },
);

/** The status icon: the status mark colour on the default variant; on soft it takes the -text ink with the message. */
// The icon box carries a zero-width space (alert.tsx) so it has a text baseline: it joins the row's baseline alignment and
// sits centred on the first line of the message.
export const alertIcon = cva('inline-flex flex-none items-center justify-center', {
  variants: {
    variant: { outline: '', subtle: 'text-current', soft: 'text-current' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    // The box is one text line high (h-lh) so its zero-width text and the glyph share the first line's centre.
    size: { xs: 'h-lh w-icon-sm [&_svg]:size-icon-sm', sm: 'h-lh w-icon-md [&_svg]:size-icon-md', md: 'h-lh w-icon-md [&_svg]:size-icon-md', lg: 'h-lh w-icon-lg [&_svg]:size-icon-lg' },
  },
  compoundVariants: [
    { variant: 'outline', tone: 'neutral', className: 'text-text-tertiary' },
    { variant: 'outline', tone: 'success', className: 'text-success' },
    { variant: 'outline', tone: 'warning', className: 'text-warning' },
    { variant: 'outline', tone: 'danger', className: 'text-danger' },
    { variant: 'outline', tone: 'info', className: 'text-info' },
  ],
  defaultVariants: { variant: 'outline', tone: 'info', size: 'md' },
});

/** The message: a <b> lead-in is semibold; in the page layout it takes the free width. */
export const alertBody = cva('[&_b]:font-semibold', {
  variants: { layout: { inline: '', page: 'min-w-0 flex-1', line: 'min-w-0' } },
  defaultVariants: { layout: 'inline' },
});

export type AlertVariantProps = Pick<VariantProps<typeof alertVariants>, 'tone' | 'variant' | 'size' | 'layout'>;
