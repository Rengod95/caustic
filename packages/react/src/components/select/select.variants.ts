import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0 (FOUNDATION "상태"): hover and the highlight are a translucent overlay of fill-hover on the face below, never a
// colour of their own. A filled face (selected, soft) takes it as a background image on top of its colour. The class names are
// written out in full so Tailwind sees each one.
const OVERLAY_HOVER = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
// soft's face: the grey well with the overlay hover, raised when focused or open. subtle shares it and adds its tone edge.
const SOFT_FACE = `${OVERLAY_HOVER} focus-visible:bg-surface-raised focus-visible:hover:bg-none data-[state=open]:bg-surface-raised data-[state=open]:hover:bg-none`;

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
 * Hover: outline steps its neutral edge to border-strong; soft lays the fill-hover overlay on its fill. Focus and an open
 * list are a fill change (outline: the sunken well, soft: the raised surface) with the focus-field ring, in every tone.
 * Invalid is the danger edge. Disabled is a colour (surface-muted fill, disabled text, subtle edge), not opacity.
 * size keeps the field heights: xs 32 · sm 36 · md 40 (default) · lg 44.
 */
export const selectTriggerVariants = cva([
  'group flex w-full min-w-0 cursor-pointer items-center gap-8 rounded-md text-left text-text outline-none transition-control',
  'focus-visible:shadow-focus-field hover:focus-visible:shadow-focus-field data-[state=open]:shadow-focus-field data-[state=open]:hover:shadow-focus-field',
  // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
  'data-[invalid]:inset-ring-0 disabled:inset-ring-0',
  'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
], {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      outline: 'bg-surface focus-visible:bg-bg-sunken data-[state=open]:bg-bg-sunken',
      solid: 'bg-surface-raised focus-visible:bg-bg-sunken data-[state=open]:bg-bg-sunken',
      subtle: '',
      soft: SOFT_FACE,
      ghost: 'bg-transparent hover:bg-fill-hover focus-visible:bg-bg-sunken data-[state=open]:bg-bg-sunken',
    },
    size: {
      xs: 'h-field-xs px-10 text-body',
      sm: 'h-field-sm px-12 text-body',
      md: 'h-field-md px-12 text-body',
      lg: 'h-field-lg px-12 text-body font-medium',
    },
  },
  compoundVariants: [
    { variant: ['outline', 'solid'], tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]' },
    { variant: ['outline', 'solid'], tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: ['outline', 'solid'], tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: ['outline', 'solid'], tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: ['outline', 'solid'], tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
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
