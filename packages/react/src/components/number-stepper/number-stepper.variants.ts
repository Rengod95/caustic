import { cva } from 'class-variance-authority';

// The form quantity field (− value +); it was NumberField appearance="stepper".
// The field family (stepper, tag-input, textarea): tone sets the --tone-* slots, variant picks the rest look.
//   outline  surface face + 1px tone edge (border when neutral): the form field
//   subtle   the tone's soft fill + 1px tone edge
//   soft     the tone's soft fill (fill-pressed when neutral), no edge
//   solid    raised face + edge: surface-raised with border when neutral, the tone wash with its edge otherwise
//   ghost    no face, no edge until focus
// Focus, invalid and disabled are drawn on top of every variant and never change with it.
export const numberStepperVariants = cva(
  [
    'inline-flex items-stretch overflow-hidden rounded-md text-body transition-control',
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
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--tone-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--tone-edge),var(--cs-focus)]',
        subtle: 'bg-(--tone-fill) shadow-[inset_0_0_0_1px_var(--tone-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--tone-edge),var(--cs-focus)]',
        soft: 'bg-(--tone-fill) focus-within:shadow-focus',
        solid: 'bg-(--tone-raised) shadow-[inset_0_0_0_1px_var(--tone-raised-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--tone-raised-edge),var(--cs-focus)]',
        ghost: 'bg-transparent focus-within:shadow-focus',
      },
      size: { xs: 'h-field-xs', sm: 'h-field-sm', md: 'h-field-md', lg: 'h-field-lg' },
    },
    // No variant default here: unset is outline, resolved in number-stepper.tsx (NumberField's default is soft).
    defaultVariants: { tone: 'neutral', size: 'md' },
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
