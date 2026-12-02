// The face of a field control (input, number field, select, combobox trigger, picker trigger, textarea, tag input, number
// stepper). Two emphasis tiers (outline and ghost) and the field heights; a field imports these and adds only what
// differs (hover, readonly, padding, type size). Focus keeps the face and the edge and adds the focus ring (--cs-focus).

/** Field emphasis: outline (default, matte surface with a subtle edge) or ghost (bare inline field). */
export type FieldVariant = 'outline' | 'ghost';

/** The 1px border edge a field draws with an inset shadow (the hairline does not change the box size). */
const EDGE =
  'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border)]';
const EDGE_FOCUS =
  'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] hover:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]';

/** The edge ring of an outline field: the resting edge, and the same edge plus the focus ring while focused. */
const fieldEdgeClass: string = `${EDGE} ${EDGE_FOCUS}`;

/** Faces by emphasis. outline = surface and border-subtle edge crispening on hover/focus, ghost = no face or edge. */
export const fieldFaceClass: Readonly<Record<FieldVariant, string>> = {
  outline: `bg-surface ${fieldEdgeClass}`,
  ghost: 'bg-transparent focus-within:shadow-focus',
} as const;

/** The same faces drawn from the --field-edge custom property, for fields whose root sets it (tag input, number stepper). */
export const fieldFaceVarClass: Readonly<Record<FieldVariant, string>> = {
  outline:
    'bg-surface shadow-[inset_0_0_0_1px_var(--field-edge)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
  ghost: fieldFaceClass.ghost,
} as const;

/** Field heights 32, 36, 40, 44. */
export const fieldHeightClass = {
  xs: 'h-field-xs',
  sm: 'h-field-sm',
  md: 'h-field-md',
  lg: 'h-field-lg',
} as const;

/** Field minimum heights, for fields that grow with their content. */
export const fieldMinHeightClass = {
  xs: 'min-h-field-xs',
  sm: 'min-h-field-sm',
  md: 'min-h-field-md',
  lg: 'min-h-field-lg',
} as const;

/** Horizontal inset of a field at each size (10, 12, 14, 16). */
export const fieldPadXClass = { xs: 'px-10', sm: 'px-12', md: 'px-14', lg: 'px-16' } as const;

/** Disabled is a colour (disabled fill, text and edge), not opacity. */
export const fieldDisabledClass =
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]';

/** The danger edge of an enabled invalid field, with the focus ring added while focused. */
export const fieldInvalidClass =
  'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]';
