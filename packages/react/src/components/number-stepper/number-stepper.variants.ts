import { cva } from 'class-variance-authority';

// The form quantity field (− value +).
// The field family (stepper, tag-input, textarea): variant picks the face, and the --field-* slots hold its edge and fill.
//   outline  surface face + 1px border edge: the form field
//   subtle   the soft fill + 1px border edge
//   soft     the soft fill (fill-pressed), no edge
//   solid    raised face + border edge: surface-raised with a border
//   ghost    no face, no edge until focus
// Focus, invalid and disabled are drawn on top of every variant and never change with it.
export const numberStepperVariants = cva(
  [
    'inline-flex items-stretch overflow-hidden rounded-md text-body transition-control',
    '[--field-edge:var(--cs-color-border)] [--field-fill:var(--cs-color-fill-pressed)] [--field-raised:var(--cs-color-surface-raised)] [--field-raised-edge:var(--cs-color-border)]',
    // The invalid edge is for an enabled field: disabled drops it, so a disabled invalid field shows the disabled edge.
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      variant: {
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]',
        subtle: 'bg-(--field-fill) shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]',
        soft: 'bg-(--field-fill) focus-within:shadow-focus',
        solid: 'bg-(--field-raised) shadow-[inset_0_0_0_1px_var(--field-raised-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-raised-edge),var(--cs-focus)]',
        ghost: 'bg-transparent focus-within:shadow-focus',
      },
      size: { xs: 'h-field-xs', sm: 'h-field-sm', md: 'h-field-md', lg: 'h-field-lg' },
    },
    // No variant default here: unset is outline, resolved in number-stepper.tsx (NumberField's default is soft).
    defaultVariants: { size: 'md' },
  },
);

/** − and +: full height, as wide as the field is tall (32 to 44). */
export const numberStepperButtonVariants = cva(
  'grid h-full shrink-0 place-items-center text-text-secondary transition-control hover:bg-fill-hover hover:text-text disabled:pointer-events-none disabled:text-text-disabled [&_svg]:size-icon-sm',
  {
    // Press: every size presses to 0.98 (press-sm and press are both 0.98).
    variants: { size: { xs: 'w-32 press-sm', sm: 'w-36 press-sm', md: 'w-40 press-sm', lg: 'w-44 press' } },
    defaultVariants: { size: 'md' },
  },
);

/** The bare numeric input between the buttons, with a quiet border hairline on each side, so the field reads as one
 *  control with the number in the middle rather than three boxes. */
export const numberStepperControlVariants = cva(
  'h-full min-w-0 border-0 border-x border-border bg-transparent text-center tabular-nums text-text outline-none disabled:text-text-disabled in-data-[disabled]:border-border-subtle',
  {
    variants: {
      size: { xs: 'w-48 text-small font-medium', sm: 'w-64 text-body', md: 'w-64 text-body', lg: 'w-80 text-prose' },
    },
    defaultVariants: { size: 'md' },
  },
);
