import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn.ts';
import { radius2Class, shadow2Class, subtleEdgeClass, type Radius, type Radius2, type Shadow, type Shadow2, type Size2, type Tone2 } from '../../lib/common-props.ts';

/** The field sizes: the gap and the label type step. The control inside keeps its own height. */
export type FieldSize = Exclude<Size2, 'xl'>;

/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 colour and read as neutral. */
export type LegacyFieldTone = 'accent' | 'agent';

export function fieldTone(tone: Tone2 | LegacyFieldTone | undefined): Tone2 {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : (tone ?? 'neutral');
}

// 1.0 radius and shadow map to the 2.0 names: radius 2xs and xs to xs, sm and md to sm, lg, xl and 2xl to md, 3xl to lg,
// 4xl to xl; shadow 1 to sm, 2 and 3 to md, 4 and 5 to lg.
const radiusTo2: Record<Radius, Radius2> = { none: 'none', '2xs': 'xs', xs: 'xs', sm: 'sm', md: 'sm', lg: 'md', xl: 'md', '2xl': 'md', '3xl': 'lg', '4xl': 'xl', full: 'full' };
const shadowTo2: Record<Shadow, Shadow2> = { none: 'none', '1': 'sm', '2': 'md', '3': 'md', '4': 'lg', '5': 'lg' };

/** Root classes for the 1.0 radius and shadow props, which stay accepted but are not in the spec. Unset adds nothing. */
export function fieldFrameClass(radius: Radius | undefined, shadow: Shadow | undefined): string {
  return cn(radius && radius2Class[radiusTo2[radius]], shadow && shadow2Class[shadowTo2[shadow]]);
}

// Gap per size: xs 4, sm 6, md 6 (the root gap), lg 8. The control inside keeps its own size.
export const fieldVariants = cva('grid min-w-0 gap-6', {
  variants: {
    size: { xs: 'gap-4', sm: 'gap-6', md: '', lg: 'gap-8' },
  },
  defaultVariants: { size: 'md' },
});

// The label is body 13 / 500 for md and lg, caption for xs and sm (dense rows).
export const fieldLabelVariants = cva('inline-flex items-center gap-4 text-body font-medium text-text-secondary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: '', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** Shared by the hint and the three messages: an inline row, 6px gap, caption type (11/16). A message can wrap, so the
 *  row is items-start and the icon box is one caption line high (16): the icon sits on the first line (D8 §6). */
export const fieldMessageVariants = cva('inline-flex items-start gap-6 text-caption animate-rise');

/** The 12px glyph that leads a message, centred in a box one caption line high (16 × 12). */
export const fieldIconVariants = cva('inline-flex h-16 w-icon-xs shrink-0 items-center justify-center [&_svg]:size-icon-xs');

// ghost (default) is the plain hint: tertiary text. A tone colours it; soft, subtle, outline and solid box it (sm radius, 4 / 8).
// subtle is soft with a 1px tone edge (border when neutral).
// Neutral soft is the neutral wash (surface-muted); neutral solid is the ink (surface-inverse with text-inverse).
export const fieldHintVariants = cva('inline-flex items-start gap-6 text-caption text-text-tertiary animate-rise', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'rounded-sm px-8 py-4 bg-surface-inverse text-text-inverse' },
    { variant: 'solid', tone: 'success', className: 'rounded-sm px-8 py-4 bg-success-solid text-success-on' },
    { variant: 'solid', tone: 'warning', className: 'rounded-sm px-8 py-4 bg-warning-solid text-warning-on' },
    { variant: 'solid', tone: 'danger', className: 'rounded-sm px-8 py-4 bg-danger-solid text-danger-on' },
    { variant: 'solid', tone: 'info', className: 'rounded-sm px-8 py-4 bg-info-solid text-info-on' },
    { variant: 'soft', tone: 'neutral', className: 'rounded-sm px-8 py-4 bg-surface-muted text-text-secondary' },
    { variant: 'soft', tone: 'success', className: 'rounded-sm px-8 py-4 bg-success-wash text-success-text' },
    { variant: 'soft', tone: 'warning', className: 'rounded-sm px-8 py-4 bg-warning-wash text-warning-text' },
    { variant: 'soft', tone: 'danger', className: 'rounded-sm px-8 py-4 bg-danger-wash text-danger-text' },
    { variant: 'soft', tone: 'info', className: 'rounded-sm px-8 py-4 bg-info-wash text-info-text' },
    { variant: 'subtle', tone: 'neutral', className: `rounded-sm px-8 py-4 bg-surface-muted text-text-secondary ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `rounded-sm px-8 py-4 bg-success-wash text-success-text ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `rounded-sm px-8 py-4 bg-warning-wash text-warning-text ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `rounded-sm px-8 py-4 bg-danger-wash text-danger-text ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `rounded-sm px-8 py-4 bg-info-wash text-info-text ${subtleEdgeClass.info}` },
    { variant: 'outline', tone: 'neutral', className: 'rounded-sm px-8 py-4 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'rounded-sm px-8 py-4 text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'rounded-sm px-8 py-4 text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'rounded-sm px-8 py-4 text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'rounded-sm px-8 py-4 text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'ghost', tone: 'success', className: 'text-success-text' },
    { variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
    { variant: 'ghost', tone: 'info', className: 'text-info-text' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost' },
});
