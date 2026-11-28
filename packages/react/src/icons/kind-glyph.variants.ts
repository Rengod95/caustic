import { cva, type VariantProps } from 'class-variance-authority';
import type { VariantFn } from '../lib/cva-types.ts';

type KindGlyphVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

// KindGlyph (2.0). The drawing is a 12-unit grid scaled to the icon size: xs 12, sm 14, md 16, lg 20 (FOUNDATION 크기:
// 아이콘 12, 14, 16, 20). The stroke stays 1px on screen at every size (non-scaling-stroke on each path, kind-glyph.tsx),
// so a bigger box draws a bigger shape with the same line. inline-block with align-middle keeps the glyph centred in a line of text.
export const kindGlyphVariants: VariantFn<KindGlyphVariantAxes> = cva(
  'inline-block shrink-0 align-middle',
  {
    variants: {
      size: {
        xs: 'size-icon-xs',
        sm: 'size-icon-sm',
        md: 'size-icon-md',
        lg: 'size-icon-lg',
      },
    },
    defaultVariants: { size: 'xs' },
  },
);

type KindGlyphVariantProps = VariantProps<typeof kindGlyphVariants>;
export type KindGlyphSize = NonNullable<KindGlyphVariantProps['size']>;
