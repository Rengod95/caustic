import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// The trigger wears the Input's faces, state for state (input.variants.ts), so a Select beside an Input in a Field reads as
// one family: no hover step on an edge or a fill, focus and an open list add the focus ring and keep the face.
// Focus and an open list never change the face: they add the focus ring (owner 2026-11-27, the field family rule).
const SOFT_FACE = 'focus-visible:shadow-focus data-[state=open]:shadow-focus';

/**
 * Option state on top of the menu item anatomy. The chosen option (data-selected; Radix also sets data-state="checked")
 * takes the fill-selected layer and keeps its text colours, with the trailing check. Hover or highlight on it adds the
 * fill-hover overlay over that layer. A disabled chosen option is surface-muted (the disabled fill) with disabled text.
 * Applied after the menu item classes so it wins over them.
 */
export const selectOptionVariants = cva([
  'data-[selected]:not-data-[disabled]:bg-fill-selected',
  'data-[selected]:not-data-[disabled]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'data-[selected]:not-data-[disabled]:data-[highlighted]:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'data-[disabled]:data-[selected]:bg-surface-muted',
]);

/** Trailing check of the chosen option, at the menu end position. Secondary text; disabled colour. */
export const selectCheckVariants = cva('ml-auto inline-flex shrink-0 items-center text-text-secondary group-data-[disabled]:text-text-disabled animate-pop [&_svg]:size-icon-sm');

/**
 * The select trigger is the field family, as Input. variant outline (default) is a field with a 1px edge in the tone's
 * edge colour (neutral: border); soft is a grey well with no edge, filled with the tone's wash (neutral: surface-muted); subtle is soft with a 1px tone edge (neutral: border).
 * Hover changes nothing but ghost (fill-hover), as in Input. Focus and an open
 * list keep the face and its edge and add the focus ring, in every tone.
 * Invalid is the danger edge. Disabled is a colour (surface-muted fill, disabled text, subtle edge), not opacity.
 * size keeps the field heights: xs 32 · sm 36 · md 40 (default) · lg 44.
 */
export const selectTriggerVariants = cva([
  'group flex w-full min-w-0 cursor-pointer items-center gap-8 rounded-md text-left text-text outline-none transition-control',
  // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
  'data-[invalid]:inset-ring-0 disabled:inset-ring-0',
  'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
], {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      outline: 'bg-surface',
      solid: 'bg-surface-raised',
      subtle: '',
      soft: SOFT_FACE,
      ghost: 'bg-transparent hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus',
    },
    size: {
      xs: 'h-field-xs px-10 text-body',
      sm: 'h-field-sm px-12 text-body',
      md: 'h-field-md px-12 text-body',
      lg: 'h-field-lg px-12 text-body font-medium',
    },
  },
  compoundVariants: [
    { variant: ['outline', 'solid'], tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: ['outline', 'solid'], tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: ['outline', 'solid'], tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: ['outline', 'solid'], tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: ['outline', 'solid'], tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    // subtle × tone: soft's face and tone wash plus the tone's 1px edge (neutral: border). Hover and open are soft's.
    { variant: 'subtle', tone: 'neutral', className: `${SOFT_FACE} bg-surface-muted ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `${SOFT_FACE} bg-success-wash ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `${SOFT_FACE} bg-warning-wash ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `${SOFT_FACE} bg-danger-wash ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `${SOFT_FACE} bg-info-wash ${subtleEdgeClass.info}` },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md' },
});
