import { cva } from 'class-variance-authority';
import type { Size2 } from '../../lib/common-props.ts';

/** The field sizes: the gap and the label type step. The control inside keeps its own height. */
export type FieldSize = Exclude<Size2, 'xl'>;

// Gap per size: xs 4, sm 6, md 6 (the root gap), lg 8. The control inside keeps its own size.
export const fieldVariants = cva('grid min-w-0 gap-6', {
  variants: {
    size: { xs: 'gap-4', sm: 'gap-6', md: '', lg: 'gap-8' },
  },
  defaultVariants: { size: 'md' },
});

// The label is body 13 / 500 for md and lg, caption for xs and sm (dense rows).
export const fieldLabelVariants = cva('inline-flex items-center gap-4 text-body font-medium text-text-secondary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: '', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** Shared by the hint and the three messages: an inline row, 6px gap, caption type (11/16). A message can wrap, so the
 *  row is items-start and the icon box is one caption line high (16): the icon sits on the first line (D8 §6). */
export const fieldMessageVariants = cva('inline-flex items-start gap-6 text-caption animate-rise');

/** The 12px glyph that leads a message, centred in a box one caption line high (16 × 12). */
export const fieldIconVariants = cva('inline-flex h-16 w-icon-xs shrink-0 items-center justify-center [&_svg]:size-icon-xs');

// The hint is always a plain tertiary line; a tone colours its text. The Field's variant is the face of the control inside it,
// not of the hint, so the hint does not change with it.
export const fieldHintVariants = cva('inline-flex items-start gap-6 text-caption text-text-tertiary animate-rise', {
  variants: {
    tone: { neutral: '', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text' },
  },
  defaultVariants: { tone: 'neutral' },
});
