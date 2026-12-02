import { cva } from 'class-variance-authority';
import type { Size } from '../../lib/common-props.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

/** The field sizes: the gap and the label type step. The control inside keeps its own height. */
export type FieldSize = Exclude<Size, 'xl'>;

type FieldVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

// Gap per size: xs 4, sm 4, md 8, lg 12. The control inside keeps its own size.
export const fieldVariants: VariantFn<FieldVariantAxes> = cva('grid min-w-0', {
  variants: {
    size: { xs: 'gap-4', sm: 'gap-4', md: 'gap-8', lg: 'gap-12' },
  },
  defaultVariants: { size: 'md' },
});

type FieldLabelVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

// The label is small 13/18 (500) for md, body 14/21 (500) for lg, and caption 12/16 (500) for xs and sm (dense rows).
export const fieldLabelVariants: VariantFn<FieldLabelVariantAxes> = cva(
  'inline-flex items-center gap-4 font-medium text-text-secondary',
  {
    variants: {
      size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-body' },
    },
    defaultVariants: { size: 'md' },
  },
);

/** Shared by the hint and the three messages: an inline row, 4px gap, caption type (12/16). A message can wrap, so the
 *  row is items-start and the icon box is one caption line high (16): the icon sits on the first line. */
export const fieldMessageVariants: StaticVariantFn = cva(
  'inline-flex items-start gap-4 text-caption text-pretty animate-rise',
);

/** The 12px glyph that leads a message, centred in a box one caption line high (16 × 12). */
export const fieldIconVariants: StaticVariantFn = cva(
  'inline-flex h-16 w-icon-xs shrink-0 items-center justify-center [&_svg]:size-icon-xs',
);

// The hint is always a plain tertiary line: error, warning and success replace it with their own colour. The Field's variant
// is the face of the control inside it, not of the hint, so the hint does not change with it.
export const fieldHintVariants: StaticVariantFn = cva(
  'inline-flex items-start gap-4 text-caption text-pretty text-text-tertiary animate-rise',
);
