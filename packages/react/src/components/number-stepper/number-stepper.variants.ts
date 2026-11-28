import { cva } from 'class-variance-authority';
import {
  fieldDisabledClass,
  fieldFaceVarClass,
  fieldHeightClass,
  fieldInvalidClass,
} from '../../lib/field-face.ts';
import type { VariantFn } from '../../lib/cva-types.ts';
import type { Variant } from '../../lib/common-props.ts';

type NumberStepperVariantAxes = { variant?: Variant; size?: 'xs' | 'sm' | 'md' | 'lg' };

// The form quantity field (− value +).
// The field family (stepper, tag-input, textarea): variant picks the face, and the --field-* slots hold its edge and fill.
//   outline  surface face + 1px border edge: the form field
//   subtle   the soft fill + 1px border edge
//   soft     the soft fill (fill-pressed), no edge
//   solid    raised face + border edge: surface-raised with a border
//   ghost    no face, no edge until focus
// Focus, invalid and disabled are drawn on top of every variant and never change with it.
export const numberStepperVariants: VariantFn<NumberStepperVariantAxes> = cva(
  [
    'inline-flex items-stretch overflow-hidden rounded-md text-body transition-control',
    '[--field-edge:var(--cs-color-border)] [--field-fill:var(--cs-color-fill-pressed)] [--field-raised:var(--cs-color-surface-raised)] [--field-raised-edge:var(--cs-color-border)]',
    // The invalid edge is for an enabled field: disabled drops it, so a disabled invalid field shows the disabled edge.
    fieldInvalidClass,
    fieldDisabledClass,
  ],
  {
    variants: {
      variant: {
        outline: fieldFaceVarClass.outline,
        subtle:
          'bg-(--field-fill) shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]',
        soft: fieldFaceVarClass.soft,
        solid:
          'bg-(--field-raised) shadow-[inset_0_0_0_1px_var(--field-raised-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-raised-edge),var(--cs-focus)]',
        ghost: fieldFaceVarClass.ghost,
      },
      size: fieldHeightClass,
    },
    // No variant default here: unset is outline, resolved in number-stepper.tsx (NumberField's default is soft).
    defaultVariants: { size: 'md' },
  },
);

type NumberStepperButtonVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** − and +: full height, as wide as the field is tall (32 to 44). */
export const numberStepperButtonVariants: VariantFn<NumberStepperButtonVariantAxes> = cva(
  'grid h-full shrink-0 place-items-center text-text-secondary transition-control hover:bg-fill-hover hover:text-text disabled:pointer-events-none disabled:text-text-disabled [&_svg]:size-icon-sm',
  {
    // Press: every size presses to 0.98 (press-sm and press are both 0.98).
    variants: {
      size: { xs: 'w-32 press-sm', sm: 'w-36 press-sm', md: 'w-40 press-sm', lg: 'w-44 press' },
    },
    defaultVariants: { size: 'md' },
  },
);

type NumberStepperControlVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The bare numeric input between the buttons, with a quiet border hairline on each side, so the field reads as one
 *  control with the number in the middle rather than three boxes. */
export const numberStepperControlVariants: VariantFn<NumberStepperControlVariantAxes> = cva(
  'h-full min-w-0 border-0 border-x border-border bg-transparent text-center tabular-nums text-text outline-none disabled:text-text-disabled in-data-[disabled]:border-border-subtle',
  {
    variants: {
      size: {
        xs: 'w-48 text-small font-medium',
        sm: 'w-64 text-body',
        md: 'w-64 text-body',
        lg: 'w-80 text-prose',
      },
    },
    defaultVariants: { size: 'md' },
  },
);
