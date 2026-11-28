import { cva } from 'class-variance-authority';
import {
  fieldFaceClass,
  fieldHeightClass,
  fieldInvalidClass,
  fieldPadXClass,
} from '../../lib/field-face.ts';
import type { VariantFn } from '../../lib/cva-types.ts';
import type { Variant } from '../../lib/common-props.ts';

/**
 * The field family: the box is 32, 36, 40, 44 (xs, sm, md, lg), md by default. The field
 * takes that height, and the corner is md (the field corner, as Input). The stepper (NumberStepper) is its own component on the same family.
 *
 * Emphasis (variant), as Input:
 *   solid   surface-raised face with a 1px border edge
 *   subtle  the soft face plus a 1px inside border edge, drawn with inset-ring
 *   soft    the muted face (surface-muted, as Input). The default: an inspector value on grey
 *   outline the surface face and a 1px border edge
 *   ghost   no face or edge until hover
 * Hover and pressed are an overlay of fill-hover / fill-pressed on the face, so the face colour stays.
 * Focus never changes the face: the field keeps its face and edge and adds the focus ring (--cs-focus).
 * Invalid is the danger edge (kept with focus); disabled is a colour (surface-muted, text-disabled).
 * The state rules (data-*) are (0,2,0) and win over the variant faces and edges (0,1,0).
 */

// A face's hover or press is a translucent overlay on the face, not a colour. Focus does not change the face, so the overlay
// also shows on a focused field.
const hoverOverlay =
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';

/** The type steps of the field family (the same as Input): the value, the prefix, the suffix and the stepper input. */
const fieldType = {
  xs: 'text-small font-medium',
  sm: 'text-body',
  md: 'text-body',
  lg: 'text-prose',
} as const;

type NumberFieldVariantAxes = { variant?: Variant; size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The field box (the root) of the scrub field. */
export const numberFieldVariants: VariantFn<NumberFieldVariantAxes> = cva(
  [
    'relative flex min-w-0 items-center gap-6 rounded-md transition-control',
    hoverOverlay,
    fieldInvalidClass,
    'data-[locked]:pointer-events-none data-[locked]:bg-bg-sunken data-[scrubbing]:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled',
  ],
  {
    variants: {
      // The faces are the Input's (round 4): solid surface-raised, subtle and soft surface-muted, outline surface.
      // solid, subtle and outline keep their border edge under focus and add the ring.
      variant: {
        solid: fieldFaceClass.solid,
        subtle: fieldFaceClass.subtle,
        soft: fieldFaceClass.soft,
        outline: fieldFaceClass.outline,
        ghost: fieldFaceClass.ghost,
      },
      // The horizontal inset is the Input's at each size (10 / 10 / 12 / 14), on the box, so the label, prefix, value and suffix
      // sit inside it; the control keeps the same 2px as Input; the label and the affixes carry none.
      size: {
        xs: `${fieldHeightClass.xs} ${fieldPadXClass.xs}`,
        sm: `${fieldHeightClass.sm} ${fieldPadXClass.sm}`,
        md: `${fieldHeightClass.md} ${fieldPadXClass.md}`,
        lg: `${fieldHeightClass.lg} ${fieldPadXClass.lg}`,
      },
    },
    defaultVariants: { variant: 'soft', size: 'md' },
  },
);

type NumberFieldControlVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The input: the bare value text, tabular figures, the type step of the size. */
export const numberFieldControlVariants: VariantFn<NumberFieldControlVariantAxes> = cva(
  'h-full w-full min-w-0 flex-1 border-0 bg-transparent px-2 tabular-nums text-text outline-none placeholder:italic placeholder:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);

type NumberFieldAffixVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/**
 * The prefix and the suffix slots (as Input's): text or an icon, text-tertiary, in the value's own type step so text sits on
 * the value's baseline. An icon is 16px and centred in the field height; a clear button in the suffix keeps its own size.
 */
export const numberFieldAffixVariants: VariantFn<NumberFieldAffixVariantAxes> = cva(
  'inline-flex shrink-0 items-center tabular-nums text-text-tertiary in-data-[disabled]:text-text-disabled [&_svg]:size-icon-sm',
  {
    variants: { size: fieldType },
    defaultVariants: { size: 'md' },
  },
);
