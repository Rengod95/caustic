import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts): radius, shadow and size on the root (size steps the stack gap; the tiles, the
// segmented control and the buttons keep their own size); tone and variant on the status line, the part's feedback.
// Two sections (owner 2026-10-27: the parts did not read as separate sections): the settings (format tiles, scale row)
// and the output (actions, status). Inside a section the gap is 12px; the actions add 12px above them (24px between the
// sections), so space, not a line, separates them.
export const exportControlsVariants = cva('grid gap-12', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-10', md: '', lg: 'gap-16' },
  },
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md' },
});
export const exportControlsScaleVariants = cva('flex items-center justify-between gap-8');
export const exportControlsScaleLabelVariants = cva('text-caption font-semibold text-text-tertiary');
/** The output section starts here: 12px more above it than the stack gap. */
export const exportControlsActionsVariants = cva('mt-12 flex items-center justify-between gap-8');
// The status has no glyph (owner 2026-10-27). soft (default, with tone success) is the result well of proposal A: the
// tone tint, lg radius, 8 / 12 padding, secondary text. ghost is a plain line in the tone text (neutral: secondary);
// outline boxes it with a 1px tone border and tone text; solid is the tone solid (ink for neutral) with on text.
export const exportControlsStatusVariants = cva('flex items-center gap-8 text-small font-normal text-text-secondary animate-rise', {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { solid: 'rounded-md px-12 py-8', soft: 'rounded-md px-12 py-8', outline: 'rounded-md px-12 py-8', ghost: '' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'accent', className: 'text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'agent', className: 'text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'ghost', tone: 'accent', className: 'text-text' },
    { variant: 'ghost', tone: 'success', className: 'text-success-text' },
    { variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
    { variant: 'ghost', tone: 'info', className: 'text-info-text' },
    { variant: 'ghost', tone: 'agent', className: 'text-text-secondary' },
  ],
  defaultVariants: { tone: 'success', variant: 'soft' },
});
