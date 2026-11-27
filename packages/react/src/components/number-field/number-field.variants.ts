import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/**
 * The field family (FOUNDATION D8 §5): the box is 32 · 36 · 40 · 44 (xs · sm · md · lg), md by default. The field
 * takes that height, and the corner is md (the field corner, as Input). The stepper (NumberStepper) and the hex field
 * (HexInput) are their own components on the same family.
 *
 * Emphasis (variant) and tone follow the Input:
 *   solid   surface face with a 1px border edge (a tone: its edge)
 *   subtle  the soft face plus a 1px inside tone edge (neutral: border), drawn with inset-ring
 *   soft    the sunken well (bg-sunken); a status tone takes its wash. The default: an inspector value on grey
 *   outline no face, a 1px border edge (a tone: its edge)
 *   ghost   no face or edge until hover
 * Hover and pressed are an overlay of fill-hover / fill-pressed on the face (FOUNDATION 상태), so the face colour stays.
 * Focus is a fill change: a field on the sunken well turns surface, a field on a surface turns bg-sunken, and focus
 * draws focus-field. Invalid is the danger edge (kept with focus); disabled is a colour (surface-muted, text-disabled).
 * The state rules (data-*) are (0,2,0) and win over the variant faces and edges (0,1,0).
 */

// A face's hover or press is a translucent overlay on the face, not a colour; a focused field shows its focus fill instead.
const hoverOverlay = 'hover:not-focus-within:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';

/** The type steps of the field family (the same as Input): the value, the unit and the stepper input. */
const fieldType = {
  xs: 'text-small font-medium',
  sm: 'text-body',
  md: 'text-body',
  lg: 'text-prose',
} as const;

/** The field box (the root) of the scrub field. */
export const numberFieldVariants = cva([
  'relative flex min-w-0 items-center rounded-md transition-control',
  hoverOverlay,
  'focus-within:shadow-focus-field',
  'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  'data-[locked]:pointer-events-none data-[locked]:bg-bg-sunken data-[reserved]:bg-bg-sunken data-[scrubbing]:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled',
], {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      solid: 'bg-surface focus-within:bg-bg-sunken',
      subtle: 'bg-bg-sunken focus-within:bg-surface',
      soft: 'bg-bg-sunken focus-within:bg-surface',
      outline: 'bg-transparent focus-within:bg-bg-sunken',
      ghost: 'bg-transparent focus-within:bg-bg-sunken',
    },
    size: { xs: 'h-field-xs', sm: 'h-field-sm', md: 'h-field-md', lg: 'h-field-lg' },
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
    { variant: 'solid', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'solid', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'solid', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'solid', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'solid', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
});

/** The input: the bare value text, tabular figures, the type step of the size. */
export const numberFieldControlVariants = cva(
  'h-full w-full min-w-0 flex-1 border-0 bg-transparent px-4 tabular-nums text-text outline-none placeholder:italic placeholder:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);

/** The unit suffix: text-tertiary in the value's own type step, so it sits on the value's baseline. */
export const numberFieldUnitVariants = cva(
  'shrink-0 pr-8 tabular-nums text-text-tertiary in-data-[disabled]:text-text-disabled',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);
