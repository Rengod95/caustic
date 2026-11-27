import { cva } from 'class-variance-authority';

/**
 * Each cell is its own field box (P9 per cell): the native input draws the fill, edge and focus edge.
 * Common props (owner 2026-10-26; OtpInput passes them to every cell, the root is a bare row), unset = today:
 *   variant outline (default) the opaque surface fill with a border.default edge (a hue: its border 6 and caret) · soft
 *   neutral.well without edge (a hue: its soft 3) · solid surface.base (a hue: a 1.5px border-strong 7 edge) · ghost no
 *   fill, a 1px bottom rule. Focus, invalid and disabled are (0,2,0)+ and win over every variant.
 *   size: cell 40x32 mono · 48x40 mono-md · 52x44 mono-lg (md) · 64x48 mono-lg.
 * Filled (owner 2026-10-28, data-inverted): a cell holding a character inverts in every variant and tone (selected utility: ink fill,
 * paper text, no edge), so the code's progress reads at a glance. Invalid and disabled drop the inversion: the danger or
 * disabled edge shows on every cell together. Focus keeps the inversion and adds the ring alone: a filled cell has no edge.
 * Focus never changes the fill (owner 2026-11-27, light mode): an empty cell keeps its face and its resting edge and adds the
 * focus ring (--cs-focus), as the Input does. A soft cell has no edge, so it takes the ring alone.
 * Current (owner 2026-10-28, not a bottom rule): the first empty cell carries a static caret mark (a 2px bar, 1em tall,
 * centred, in the tone's solid colour; accent for neutral) that says where the next character lands, also after a paste or
 * while focus is elsewhere. Focus hides it: the native caret and the focus ring take over.
 */
export const otpCellVariants = cva([
  'min-w-0 border-0 bg-surface p-0 text-center font-mono text-text outline-none',
  'caret-surface-inverse transition-control',
  // The current-cell caret mark, drawn as a background image (an input has no pseudo-elements). --otp-cue is the tone colour.
  '[--otp-cue:var(--cs-color-surface-inverse)] bg-center bg-no-repeat bg-[length:calc(var(--spacing)*2)_1em]',
  'data-[current]:not-focus:bg-[image:linear-gradient(var(--otp-cue),var(--otp-cue))]',
  'shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  // Focus adds the ring to the edge each variant and tone rests on (compoundVariants below); the fill does not change.
  // Invalid is the danger border-strong edge for an enabled cell; invalid + focus keeps it and adds the outer focus ring.
  'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  // Disabled is a colour, not opacity; a disabled cell keeps the disabled edge (the tone drops out).
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  // Inverted (set on a filled cell that is neither invalid nor disabled): ink inversion, no edge; focus adds the ring alone.
  'data-[inverted]:selected data-[inverted]:not-focus:shadow-none data-[inverted]:focus:shadow-focus',
], {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: {
      xs: 'h-40 w-32 font-mono text-code', sm: 'h-48 w-40 font-mono text-code-sm', md: 'h-otp-h w-otp-w font-mono text-title-lg', lg: 'h-64 w-48 font-mono text-title-lg',
    },
  },
  compoundVariants: [
    // Focus keeps the edge the cell rests on and adds the ring, per variant and tone (the neutral outline rests on the base edge).
    { variant: 'outline', tone: 'neutral', className: 'focus:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] caret-surface-inverse focus:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] caret-success-solid [--otp-cue:var(--cs-color-success-solid)] focus:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] caret-warning-solid [--otp-cue:var(--cs-color-warning-solid)] focus:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] caret-danger-solid [--otp-cue:var(--cs-color-danger-solid)] focus:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] caret-info-solid [--otp-cue:var(--cs-color-info-solid)] focus:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] caret-surface-inverse [--otp-cue:var(--cs-color-surface-inverse)] focus:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    // soft: no edge, so focus is the ring alone; the fill stays.
    { variant: 'soft', tone: 'neutral', className: 'bg-bg-sunken shadow-none focus:shadow-focus' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted shadow-none caret-surface-inverse focus:shadow-focus' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash shadow-none caret-success-solid [--otp-cue:var(--cs-color-success-solid)] focus:shadow-focus' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash shadow-none caret-warning-solid [--otp-cue:var(--cs-color-warning-solid)] focus:shadow-focus' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash shadow-none caret-danger-solid [--otp-cue:var(--cs-color-danger-solid)] focus:shadow-focus' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash shadow-none caret-info-solid [--otp-cue:var(--cs-color-info-solid)] focus:shadow-focus' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted shadow-none caret-surface-inverse [--otp-cue:var(--cs-color-surface-inverse)] focus:shadow-focus' },
    { variant: 'solid', tone: 'neutral', className: 'bg-surface focus:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong)] caret-surface-inverse focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong),var(--cs-focus)]' },
    { variant: 'solid', tone: 'success', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-success-edge)] caret-success-solid [--otp-cue:var(--cs-color-success-solid)] focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'warning', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-warning-edge)] caret-warning-solid [--otp-cue:var(--cs-color-warning-solid)] focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'danger', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-danger-edge)] caret-danger-solid [--otp-cue:var(--cs-color-danger-solid)] focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'info', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-info-edge)] caret-info-solid [--otp-cue:var(--cs-color-info-solid)] focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-info-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong)] caret-surface-inverse [--otp-cue:var(--cs-color-surface-inverse)] focus:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong),var(--cs-focus)]' },
    { variant: 'ghost', className: 'bg-transparent shadow-[inset_0_-1px_0_var(--cs-color-border)]' },
    // ghost: the 1px bottom rule stays under the focus ring (the neutral rule is the ghost compound above).
    { variant: 'ghost', tone: 'neutral', className: 'focus:shadow-[inset_0_-1px_0_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'accent', className: 'shadow-[inset_0_-1px_0_var(--cs-color-border)] caret-surface-inverse focus:shadow-[inset_0_-1px_0_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'success', className: 'shadow-[inset_0_-1px_0_var(--cs-color-success-edge)] caret-success-solid [--otp-cue:var(--cs-color-success-solid)] focus:shadow-[inset_0_-1px_0_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'warning', className: 'shadow-[inset_0_-1px_0_var(--cs-color-warning-edge)] caret-warning-solid [--otp-cue:var(--cs-color-warning-solid)] focus:shadow-[inset_0_-1px_0_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'danger', className: 'shadow-[inset_0_-1px_0_var(--cs-color-danger-edge)] caret-danger-solid [--otp-cue:var(--cs-color-danger-solid)] focus:shadow-[inset_0_-1px_0_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'info', className: 'shadow-[inset_0_-1px_0_var(--cs-color-info-edge)] caret-info-solid [--otp-cue:var(--cs-color-info-solid)] focus:shadow-[inset_0_-1px_0_var(--cs-color-info-edge),var(--cs-focus)]' },
    { variant: 'ghost', tone: 'agent', className: 'shadow-[inset_0_-1px_0_var(--cs-color-border)] caret-surface-inverse [--otp-cue:var(--cs-color-surface-inverse)] focus:shadow-[inset_0_-1px_0_var(--cs-color-border),var(--cs-focus)]' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', radius: 'xl', shadow: 'none', size: 'md' },
});
