import { subtleEdgeClass } from './common-props.ts';

// The face of a field control (input, number field, select, combobox trigger, picker trigger, textarea, tag input, number
// stepper). One definition of the five emphasis values and the field heights; a field imports these and adds only what
// differs (hover, readonly, padding, type size). Focus keeps the face and the edge and adds the focus ring (--cs-focus).

/** The 1px border edge a field draws with an inset shadow (the hairline does not change the box size). */
const EDGE = 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]';
const EDGE_FOCUS = 'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]';

/** The edge ring of an outline or solid field: the resting edge, and the same edge plus the focus ring while focused. */
export const fieldEdgeClass: "shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]" = `${EDGE} ${EDGE_FOCUS}`;

/** Faces by emphasis. outline = surface and border edge, solid = raised surface and border edge, soft = muted fill,
 *  subtle = soft plus a 1px inside edge, ghost = no face or edge. */
export const fieldFaceClass: { readonly outline: "bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]"; readonly solid: "bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]"; readonly subtle: `bg-surface-muted focus-within:shadow-focus ${string}`; readonly soft: "bg-surface-muted focus-within:shadow-focus"; readonly ghost: "bg-transparent focus-within:shadow-focus" } = {
  outline: `bg-surface ${fieldEdgeClass}`,
  solid: `bg-surface-raised ${fieldEdgeClass}`,
  subtle: `bg-surface-muted focus-within:shadow-focus ${subtleEdgeClass.neutral}`,
  soft: 'bg-surface-muted focus-within:shadow-focus',
  ghost: 'bg-transparent focus-within:shadow-focus',
} as const;

/** The same faces drawn from the --field-edge / --field-fill / --field-raised custom properties, for fields whose root sets them
 *  (tag input, number stepper). subtle differs per field and stays with it. */
export const fieldFaceVarClass: { readonly outline: "bg-surface shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]"; readonly soft: "bg-(--field-fill) focus-within:shadow-focus"; readonly ghost: "bg-transparent focus-within:shadow-focus" } = {
  outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]',
  soft: 'bg-(--field-fill) focus-within:shadow-focus',
  ghost: fieldFaceClass.ghost,
} as const;

/** Field heights 32, 36, 40, 44. */
export const fieldHeightClass: { readonly xs: "h-field-xs"; readonly sm: "h-field-sm"; readonly md: "h-field-md"; readonly lg: "h-field-lg" } = { xs: 'h-field-xs', sm: 'h-field-sm', md: 'h-field-md', lg: 'h-field-lg' } as const;

/** Field minimum heights, for fields that grow with their content. */
export const fieldMinHeightClass: { readonly xs: "min-h-field-xs"; readonly sm: "min-h-field-sm"; readonly md: "min-h-field-md"; readonly lg: "min-h-field-lg" } = { xs: 'min-h-field-xs', sm: 'min-h-field-sm', md: 'min-h-field-md', lg: 'min-h-field-lg' } as const;

/** Horizontal inset of a field at each size (10, 10, 12, 14). */
export const fieldPadXClass: { readonly xs: "px-10"; readonly sm: "px-10"; readonly md: "px-12"; readonly lg: "px-14" } = { xs: 'px-10', sm: 'px-10', md: 'px-12', lg: 'px-14' } as const;

/** Disabled is a colour (disabled fill, text and edge), not opacity. */
export const fieldDisabledClass = 'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]';

/** The danger edge of an enabled invalid field, with the focus ring added while focused. */
export const fieldInvalidClass = 'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]';
