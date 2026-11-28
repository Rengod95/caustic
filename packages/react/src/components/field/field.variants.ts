import { cva } from 'class-variance-authority';
import type { Size } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** The field sizes: the gap and the label type step. The control inside keeps its own height. */
export type FieldSize = Exclude<Size, 'xl'>;

// Gap per size: xs 4, sm 6, md 6 (the root gap), lg 8. The control inside keeps its own size.
export const fieldVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid min-w-0 gap-6', {
  variants: {
    size: { xs: 'gap-4', sm: 'gap-6', md: '', lg: 'gap-8' },
  },
  defaultVariants: { size: 'md' },
});

// The label is body 13 / 500 for md and lg, caption for xs and sm (dense rows).
export const fieldLabelVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex items-center gap-4 text-body font-medium text-text-secondary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: '', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** Shared by the hint and the three messages: an inline row, 6px gap, caption type (11/16). A message can wrap, so the
 *  row is items-start and the icon box is one caption line high (16): the icon sits on the first line. */
export const fieldMessageVariants: (props?: ClassProp | undefined) => string = cva('inline-flex items-start gap-6 text-caption animate-rise');

/** The 12px glyph that leads a message, centred in a box one caption line high (16 × 12). */
export const fieldIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex h-16 w-icon-xs shrink-0 items-center justify-center [&_svg]:size-icon-xs');

// The hint is always a plain tertiary line: error, warning and success replace it with their own colour. The Field's variant
// is the face of the control inside it, not of the hint, so the hint does not change with it.
export const fieldHintVariants: (props?: ClassProp | undefined) => string = cva('inline-flex items-start gap-6 text-caption text-text-tertiary animate-rise');
