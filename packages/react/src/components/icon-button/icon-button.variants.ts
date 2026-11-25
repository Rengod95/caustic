import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0. The variant is the emphasis and the tone its status colour (lib/common-props). ghost neutral is the quiet
// default; solid neutral is the ink action (surface-inverse, text-inverse). Hover and pressed are the fill-hover and
// fill-pressed overlays (FOUNDATION 상태): a filled face takes them as a background image over its colour, a transparent
// face as its colour. A toggle that is on inverts (selected utility: ink fill, paper icon, no edge); disabled drops the
// inversion and the tone (disabled is a colour, not opacity).
const OVERLAY = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';
const QUIET = 'hover:bg-fill-hover active:bg-fill-pressed';

export const iconButtonVariants = cva(
  [
    'relative inline-grid shrink-0 place-items-center select-none font-ui',
    'transition-control',
    'outline-none focus-visible:shadow-focus',
    'aria-pressed:not-disabled:selected aria-pressed:not-disabled:shadow-none aria-pressed:not-disabled:inset-ring-0 aria-pressed:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] aria-pressed:not-disabled:focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:inset-ring-0 disabled:text-text-disabled disabled:aria-pressed:bg-surface-muted disabled:aria-pressed:text-text-disabled disabled:aria-pressed:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        solid: `bg-surface-inverse text-text-inverse ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        // the soft face; its tone edge comes from the subtle compounds below
        subtle: `bg-surface-muted text-text ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        soft: `bg-surface-muted text-text ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        outline: `bg-transparent text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] ${QUIET} hover:text-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]`,
        ghost: `bg-transparent text-text-secondary ${QUIET} hover:text-text`,
      },
      size: {
        // xs is the minimum target (24px): an invisible ::after widens the hit area 2px on every side without moving the
        // layout (owner 2026-10-27, B), so a pointer that lands just outside a dense row's button still hits it.
        // Press: the small icon targets (24 and 28px) press to 0.94, the larger ones to 0.97.
        xs: 'size-control-sm rounded-sm press-sm after:absolute after:-inset-2 after:content-[""]',
        sm: 'size-control-md rounded-md press-sm',
        md: 'size-control-lg rounded-md press',
        lg: 'size-control-xl rounded-md press',
      },
    },
    compoundVariants: [
      // solid × tone (neutral solid is the ink face above)
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
      // soft × tone
      { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
      // subtle × tone: the soft face (variant above; the tone wash below) plus the tone edge; neutral is the face and the border edge
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash text-success-text ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash text-info-text ${subtleEdgeClass.info}` },
      // outline × tone
      { variant: 'outline', tone: 'success', className: 'text-success-text hover:text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'text-warning-text hover:text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'text-danger-text hover:text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'text-info-text hover:text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      // ghost × tone
      { variant: 'ghost', tone: 'success', className: 'text-success-text hover:text-success-text' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text hover:text-warning-text' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text hover:text-danger-text' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text hover:text-info-text' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'ghost', size: 'md' },
  },
);

export const iconButtonIconVariants = cva('inline-grid place-items-center [&_svg]:size-full', {
  variants: {
    size: { xs: 'size-icon-sm', sm: 'size-icon-md', md: 'size-icon-md', lg: 'size-icon-lg' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
  },
  // The send arrow: solid at sm (the composer and textarea send button).
  compoundVariants: [{ variant: 'solid', size: 'sm', className: 'size-icon-send' }],
  defaultVariants: { size: 'md', variant: 'ghost' },
});

/** A toggle (pressed or defaultPressed set) in the ghost variant rests on a faint sunken well, so the off state reads as
 *  a two-state control and not as a plain action (owner 2026-10-27, A; from icon-toggle). Hover still takes
 *  fill-hover (or the tone text), on still inverts (selected), disabled drops the well. */
export const iconButtonToggleVariants = cva('', {
  variants: { variant: { solid: '', subtle: '', soft: '', outline: '', ghost: 'bg-bg-sunken disabled:bg-transparent' } },
  defaultVariants: { variant: 'ghost' },
});

/** Radius (2.0 names), applied after the button classes so an explicit value wins. No default: unset keeps the size radius. */
export const iconButtonFrameVariants = cva('', {
  variants: {
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
  },
});
