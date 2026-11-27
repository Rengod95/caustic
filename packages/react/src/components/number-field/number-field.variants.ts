import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/**
 * The field family (FOUNDATION D8 §5): the box is 32 · 36 · 40 · 44 (xs · sm · md · lg), md by default. The field
 * takes that height, and the corner is md (the field corner, as Input). The stepper (NumberStepper) is its own component on the same family.
 *
 * Emphasis (variant) and tone follow the Input:
 *   solid   surface-raised face with a 1px border edge (a tone: its edge)
 *   subtle  the soft face plus a 1px inside tone edge (neutral: border), drawn with inset-ring
 *   soft    the muted face (surface-muted, as Input); a status tone takes its wash. The default: an inspector value on grey
 *   outline the surface face and a 1px border edge (a tone: its edge)
 *   ghost   no face or edge until hover
 * Hover and pressed are an overlay of fill-hover / fill-pressed on the face (FOUNDATION 상태), so the face colour stays.
 * Focus never changes the face and never draws focus-field (owner 2026-11-27): the field keeps its face and edge and adds
 * the focus ring (--cs-focus). Invalid is the danger edge (kept with focus); disabled is a colour (surface-muted, text-disabled).
 * The state rules (data-*) are (0,2,0) and win over the variant faces and edges (0,1,0).
 */

// A face's hover or press is a translucent overlay on the face, not a colour. Focus does not change the face, so the overlay
// also shows on a focused field.
const hoverOverlay = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';

/** The type steps of the field family (the same as Input): the value, the prefix, the suffix and the stepper input. */
const fieldType = {
  xs: 'text-small font-medium',
  sm: 'text-body',
  md: 'text-body',
  lg: 'text-prose',
} as const;

/** The field box (the root) of the scrub field. */
export const numberFieldVariants = cva([
  'relative flex min-w-0 items-center gap-6 rounded-md transition-control',
  hoverOverlay,
  'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  'data-[locked]:pointer-events-none data-[locked]:bg-bg-sunken data-[scrubbing]:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled',
], {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      // solid and outline draw their focus ring in compoundVariants, with the tone's edge.
      // The faces are the Input's (round 4): solid surface-raised, subtle and soft surface-muted, outline surface.
      solid: 'bg-surface-raised',
      subtle: 'bg-surface-muted focus-within:shadow-focus',
      soft: 'bg-surface-muted focus-within:shadow-focus',
      outline: 'bg-surface',
      ghost: 'bg-transparent focus-within:shadow-focus',
    },
    // The horizontal inset is the Input's at each size (10 / 10 / 12 / 14), on the box, so the label, prefix, value and suffix
    // sit inside it; the control keeps the same 2px as Input; the label and the affixes carry none.
    size: { xs: 'h-field-xs px-10', sm: 'h-field-sm px-10', md: 'h-field-md px-12', lg: 'h-field-lg px-14' },
  },
  compoundVariants: [
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
    { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
    // solid and outline: focus keeps the tone's edge and adds the ring.
    { variant: 'solid', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'solid', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: 'solid', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
});

/** The input: the bare value text, tabular figures, the type step of the size. */
export const numberFieldControlVariants = cva(
  'h-full w-full min-w-0 flex-1 border-0 bg-transparent px-2 tabular-nums text-text outline-none placeholder:italic placeholder:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);

/**
 * The prefix and the suffix slots (as Input's): text or an icon, text-tertiary, in the value's own type step so text sits on
 * the value's baseline. An icon is 16px and centred in the field height; a clear button in the suffix keeps its own size.
 */
export const numberFieldAffixVariants = cva(
  'inline-flex shrink-0 items-center tabular-nums text-text-tertiary in-data-[disabled]:text-text-disabled [&_svg]:size-icon-sm',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);
