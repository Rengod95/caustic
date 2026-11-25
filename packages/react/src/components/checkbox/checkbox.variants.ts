import { cva } from 'class-variance-authority';
import type { Radius, Radius2, Shadow, Shadow2, Tone2 } from '../../lib/common-props.ts';

/** 1.0 tones, removed in phase 5. Props still accept them and map them to 2.0 before cva (toTone2). */
export type LegacyTone = 'accent' | 'agent';

/** accent and agent read as ink in 2.0, the neutral tone (D7: the agent shows only as the composer beam). */
export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

/** 1.0 corner to the nearest 2.0 corner (the mapping of common-props radiusClass). */
const RADIUS_2: Record<Radius, Radius2> = { none: 'none', '2xs': 'xs', xs: 'xs', sm: 'sm', md: 'sm', lg: 'md', xl: 'md', '2xl': 'md', '3xl': 'lg', '4xl': 'xl', full: 'full' };
export function toRadius2(radius: Radius | undefined): Radius2 | undefined {
  return radius === undefined ? undefined : RADIUS_2[radius];
}

/** 1.0 elevation to the nearest 2.0 shadow: 1 → sm, 2 and 3 → md, 4 and 5 → lg. */
const SHADOW_2: Record<Shadow, Shadow2> = { none: 'none', '1': 'sm', '2': 'md', '3': 'md', '4': 'lg', '5': 'lg' };
export function toShadow2(shadow: Shadow | undefined): Shadow2 | undefined {
  return shadow === undefined ? undefined : SHADOW_2[shadow];
}

// subtle's 1px tone edge (subtleEdgeClass) is drawn on the checked and mixed box only, where soft paints its face; the unchecked
// box keeps its border-strong ring. Written out per tone so Tailwind sees each class under the state variant. Invalid keeps the
// danger edge (drawn as the box shadow), and disabled drops the tone edge.
const SUBTLE_EDGE_OFF = 'enabled:aria-invalid:inset-ring-0 disabled:data-[state=checked]:inset-ring-0 disabled:data-[state=indeterminate]:inset-ring-0';

/**
 * The box: 20px by default (size lg; owner 2026-10-27 asked for 1–2px over the 18px md, which stays size-check): surface with a border-strong ring; checked and mixed fill it with
 * surface-inverse (ink) and the mark in text-inverse (tone neutral, variant solid). Other tones and variants change only the checked / mixed look:
 * solid = tone solid fill, subtle = soft plus a 1px tone edge (neutral: border), soft = tone wash fill with tone text mark, outline = a 1.5px tone edge with the mark in tone text,
 * ghost = the mark alone. Invalid draws the danger edge together with the focus ring in every checked state; disabled is a
 * colour (surface-muted / text-disabled / border-subtle), never opacity, and wins over both.
 */
export const checkboxVariants = cva(
  [
    'inline-grid size-check shrink-0 place-items-center rounded-sm bg-surface text-text-inverse transition-control',
    'shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] outline-none focus-visible:shadow-focus',
    // Invalid: scoped to enabled boxes because disabled wins (the tone drops out). The extra :enabled also lifts it
    // above data-[state=checked|indeterminate]:shadow-none, so checked and mixed boxes keep it.
    'enabled:aria-invalid:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] enabled:aria-invalid:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[state=checked]:bg-surface-inverse data-[state=checked]:shadow-none data-[state=indeterminate]:bg-surface-inverse data-[state=indeterminate]:shadow-none',
    'data-[state=checked]:focus-visible:shadow-focus data-[state=indeterminate]:focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'disabled:data-[state=checked]:bg-surface-muted disabled:data-[state=indeterminate]:bg-surface-muted',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      size: { xs: 'size-14', sm: 'size-16', md: '', lg: 'size-20' },
    },
    compoundVariants: [
      { tone: 'neutral', variant: 'solid', class: 'text-text-inverse data-[state=checked]:bg-surface-inverse data-[state=indeterminate]:bg-surface-inverse' },
      { tone: 'success', variant: 'solid', class: 'text-success-on data-[state=checked]:bg-success-solid data-[state=indeterminate]:bg-success-solid' },
      { tone: 'warning', variant: 'solid', class: 'text-warning-on data-[state=checked]:bg-warning-solid data-[state=indeterminate]:bg-warning-solid' },
      { tone: 'danger', variant: 'solid', class: 'text-danger-on data-[state=checked]:bg-danger-solid data-[state=indeterminate]:bg-danger-solid' },
      { tone: 'info', variant: 'solid', class: 'text-info-on data-[state=checked]:bg-info-solid data-[state=indeterminate]:bg-info-solid' },
      { tone: 'neutral', variant: 'soft', class: 'text-text data-[state=checked]:bg-surface-muted data-[state=indeterminate]:bg-surface-muted' },
      { tone: 'success', variant: 'soft', class: 'text-success-text data-[state=checked]:bg-success-wash data-[state=indeterminate]:bg-success-wash' },
      { tone: 'warning', variant: 'soft', class: 'text-warning-text data-[state=checked]:bg-warning-wash data-[state=indeterminate]:bg-warning-wash' },
      { tone: 'danger', variant: 'soft', class: 'text-danger-text data-[state=checked]:bg-danger-wash data-[state=indeterminate]:bg-danger-wash' },
      { tone: 'info', variant: 'soft', class: 'text-info-text data-[state=checked]:bg-info-wash data-[state=indeterminate]:bg-info-wash' },
      { tone: 'neutral', variant: 'outline', class: 'text-text data-[state=checked]:bg-surface data-[state=indeterminate]:bg-surface data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-strong)]' },
      { tone: 'success', variant: 'outline', class: 'text-success-text data-[state=checked]:bg-surface data-[state=indeterminate]:bg-surface data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-success-edge)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--cs-color-success-edge)]' },
      { tone: 'warning', variant: 'outline', class: 'text-warning-text data-[state=checked]:bg-surface data-[state=indeterminate]:bg-surface data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-warning-edge)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--cs-color-warning-edge)]' },
      { tone: 'danger', variant: 'outline', class: 'text-danger-text data-[state=checked]:bg-surface data-[state=indeterminate]:bg-surface data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-danger-edge)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--cs-color-danger-edge)]' },
      { tone: 'info', variant: 'outline', class: 'text-info-text data-[state=checked]:bg-surface data-[state=indeterminate]:bg-surface data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-info-edge)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--cs-color-info-edge)]' },
      { tone: 'neutral', variant: 'ghost', class: 'text-text data-[state=checked]:bg-transparent data-[state=indeterminate]:bg-transparent' },
      { tone: 'success', variant: 'ghost', class: 'text-success-text data-[state=checked]:bg-transparent data-[state=indeterminate]:bg-transparent' },
      { tone: 'warning', variant: 'ghost', class: 'text-warning-text data-[state=checked]:bg-transparent data-[state=indeterminate]:bg-transparent' },
      { tone: 'danger', variant: 'ghost', class: 'text-danger-text data-[state=checked]:bg-transparent data-[state=indeterminate]:bg-transparent' },
      { tone: 'info', variant: 'ghost', class: 'text-info-text data-[state=checked]:bg-transparent data-[state=indeterminate]:bg-transparent' },
      { tone: 'neutral', variant: 'subtle', class: `text-text data-[state=checked]:bg-surface-muted data-[state=indeterminate]:bg-surface-muted data-[state=checked]:inset-ring data-[state=checked]:inset-ring-border data-[state=indeterminate]:inset-ring data-[state=indeterminate]:inset-ring-border ${SUBTLE_EDGE_OFF}` },
      { tone: 'success', variant: 'subtle', class: `text-success-text data-[state=checked]:bg-success-wash data-[state=indeterminate]:bg-success-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-success-edge data-[state=indeterminate]:inset-ring data-[state=indeterminate]:inset-ring-success-edge ${SUBTLE_EDGE_OFF}` },
      { tone: 'warning', variant: 'subtle', class: `text-warning-text data-[state=checked]:bg-warning-wash data-[state=indeterminate]:bg-warning-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-warning-edge data-[state=indeterminate]:inset-ring data-[state=indeterminate]:inset-ring-warning-edge ${SUBTLE_EDGE_OFF}` },
      { tone: 'danger', variant: 'subtle', class: `text-danger-text data-[state=checked]:bg-danger-wash data-[state=indeterminate]:bg-danger-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-danger-edge data-[state=indeterminate]:inset-ring data-[state=indeterminate]:inset-ring-danger-edge ${SUBTLE_EDGE_OFF}` },
      { tone: 'info', variant: 'subtle', class: `text-info-text data-[state=checked]:bg-info-wash data-[state=indeterminate]:bg-info-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-info-edge data-[state=indeterminate]:inset-ring data-[state=indeterminate]:inset-ring-info-edge ${SUBTLE_EDGE_OFF}` },
    ],
    defaultVariants: { tone: 'neutral', variant: 'solid', size: 'lg' },
  },
);

/** Deprecated 1.0 corner and elevation (not in the spec), applied after the box so an explicit value wins. Written out for Tailwind. */
export const checkboxShapeVariants = cva('', {
  variants: {
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: '', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
});

/**
 * The check mark centered in the box; it steps with the box size. The check is a DrawnCheck (stroke 3, drawn in over 220ms when the
 * box is checked by the user, instant under reduced motion). The mixed dash is not in this mark: it keeps its own pop.
 */
export const checkboxMarkVariants = cva('', {
  variants: { size: { xs: 'size-10', sm: 'size-icon-xs', md: 'size-icon-sm', lg: 'size-icon-md' } },
  defaultVariants: { size: 'lg' },
});
