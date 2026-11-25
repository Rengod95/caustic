import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/**
 * The field family (FOUNDATION D8 §5): the box is 32 · 36 · 40 · 44 (xs · sm · md · lg), md by default. The scrub field,
 * the stepper and the hex field all take that height, and the corner is md (the field corner, as Input).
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

// ── format="hex" (HexInput is its preset) ── the mono hex field on the same field family.
// The bound state is a token chip: the ink fill (fill-selected) with the border-strong edge, on a field that is not disabled.
export const numberFieldHexVariants = cva(
  [
    'relative flex min-w-0 items-center gap-6 rounded-md font-mono font-normal transition-control',
    'focus-within:shadow-focus-field',
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[bound]:not-data-[disabled]:bg-fill-selected data-[bound]:text-text data-[bound]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
    'data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:bg-bg-sunken',
        subtle: 'bg-bg-sunken focus-within:bg-surface',
        soft: 'bg-bg-sunken focus-within:bg-surface',
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:bg-bg-sunken',
        ghost: 'bg-transparent hover:not-focus-within:bg-fill-hover focus-within:bg-bg-sunken',
      },
      size: {
        xs: 'h-field-xs px-8 text-code-sm',
        sm: 'h-field-sm px-8 text-code-sm',
        md: 'h-field-md px-8 text-code-sm',
        lg: 'h-field-lg px-10 text-code',
      },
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
      { variant: 'solid', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'solid', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'solid', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'solid', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
  },
);

/** The bare uppercase mono input; its type steps with the size. */
export const numberFieldHexControlVariants = cva(
  'h-full w-full min-w-0 flex-1 border-0 bg-transparent font-mono font-normal text-text uppercase outline-none placeholder:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: { size: { xs: 'text-code-sm', sm: 'text-code-sm', md: 'text-code-sm', lg: 'text-code' } },
    defaultVariants: { size: 'md' },
  },
);

/** Bound only: the link glyph and the token path, in the chip's text colour (disabled colour while disabled). */
export const numberFieldHexIconVariants = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text in-data-[disabled]:text-text-disabled [&_svg]:size-full');
export const numberFieldHexTokenVariants = cva('min-w-0 truncate text-text in-data-[disabled]:text-text-disabled');

// ── appearance="stepper" (was stepper-input) ── the form quantity field.
// The field family (stepper, tag-input, textarea): tone sets the --tone-* slots, variant picks the rest look.
//   outline  surface face + 1px tone edge (border when neutral): the form field
//   subtle   the tone's soft fill + 1px tone edge
//   soft     the tone's soft fill (fill-pressed when neutral), no edge
//   solid    raised face + edge: surface-raised with border when neutral, the tone wash with its edge otherwise
//   ghost    no face, no edge until focus
// Focus, invalid and disabled are drawn on top of every variant and never change with it.
export const numberFieldStepperVariants = cva(
  [
    'inline-flex items-stretch overflow-hidden rounded-md text-body transition-control',
    'focus-within:shadow-focus-field',
    // The invalid edge is for an enabled field: disabled drops the tone, so a disabled invalid field shows the disabled edge.
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      tone: {
        neutral: '[--tone-edge:var(--cs-color-border)] [--tone-fill:var(--cs-color-fill-pressed)] [--tone-raised:var(--cs-color-surface-raised)] [--tone-raised-edge:var(--cs-color-border)]',
        success: '[--tone-edge:var(--cs-color-success-edge)] [--tone-fill:var(--cs-color-success-wash)] [--tone-raised:var(--cs-color-success-wash)] [--tone-raised-edge:var(--cs-color-success-edge)]',
        warning: '[--tone-edge:var(--cs-color-warning-edge)] [--tone-fill:var(--cs-color-warning-wash)] [--tone-raised:var(--cs-color-warning-wash)] [--tone-raised-edge:var(--cs-color-warning-edge)]',
        danger: '[--tone-edge:var(--cs-color-danger-edge)] [--tone-fill:var(--cs-color-danger-wash)] [--tone-raised:var(--cs-color-danger-wash)] [--tone-raised-edge:var(--cs-color-danger-edge)]',
        info: '[--tone-edge:var(--cs-color-info-edge)] [--tone-fill:var(--cs-color-info-wash)] [--tone-raised:var(--cs-color-info-wash)] [--tone-raised-edge:var(--cs-color-info-edge)]',
      },
      variant: {
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--tone-edge)] focus-within:bg-bg-sunken',
        subtle: 'bg-(--tone-fill) shadow-[inset_0_0_0_1px_var(--tone-edge)] focus-within:bg-surface',
        soft: 'bg-(--tone-fill) focus-within:bg-surface',
        solid: 'bg-(--tone-raised) shadow-[inset_0_0_0_1px_var(--tone-raised-edge)] focus-within:bg-bg-sunken',
        ghost: 'bg-transparent focus-within:bg-bg-sunken',
      },
      size: { xs: 'h-field-xs', sm: 'h-field-sm', md: 'h-field-md', lg: 'h-field-lg' },
    },
    // No variant default here: unset is outline, resolved in number-field.tsx (the scrub field's default is soft).
    defaultVariants: { tone: 'neutral', size: 'md' },
  },
);

/** − and +: full height, as wide as the field is tall (32 to 44). */
export const numberFieldStepButtonVariants = cva(
  'grid h-full shrink-0 place-items-center text-text-secondary transition-control hover:bg-fill-hover hover:text-text disabled:pointer-events-none disabled:text-text-disabled [&_svg]:size-icon-sm',
  {
    // Press: every size presses to 0.98 (press-sm and press are both 0.98).
    variants: { size: { xs: 'w-32 press-sm', sm: 'w-36 press-sm', md: 'w-40 press-sm', lg: 'w-44 press' } },
    defaultVariants: { size: 'md' },
  },
);

/** The bare numeric input between the buttons, with a quiet border hairline on each side, so the field reads as one
 *  control with the number in the middle rather than three boxes. */
export const numberFieldStepperControlVariants = cva(
  'h-full min-w-0 border-0 border-x border-border bg-transparent text-center tabular-nums text-text outline-none disabled:text-text-disabled in-data-[disabled]:border-border-subtle',
  {
    variants: {
      size: { xs: 'w-48 text-small font-medium', sm: 'w-64 text-body', md: 'w-64 text-body', lg: 'w-80 text-prose' },
    },
    defaultVariants: { size: 'md' },
  },
);
