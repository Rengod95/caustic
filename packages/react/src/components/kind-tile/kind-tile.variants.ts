import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class } from '../../lib/common-props.ts';
import {
  categoryFaceClass, categoryInkClass, categoryOnSolidClass, categorySolidClass, type CategoryKey,
} from '../kind-glyph/category.ts';

// KindTile (2.0). A square tile: the kind glyph on the category face (soft) or the category solid fill (solid).
// size is the tag scale (20 / 24 / 28 / 32, FOUNDATION 크기: control-xs…lg). The glyph size is set in kind-tile.tsx.
// draft is a dashed 1px edge in the ink colour on a transparent face (outline-dashed, -outline-offset-1).
export const kindTileVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    size: {
      xs: 'h-control-xs w-control-xs',
      sm: 'h-control-sm w-control-sm',
      md: 'h-control-md w-control-md',
      lg: 'h-control-lg w-control-lg',
    },
    radius: radius2Class,
    draft: {
      true: 'outline outline-1 -outline-offset-1 outline-dashed outline-current',
      false: '',
    },
  },
  defaultVariants: { size: 'md', radius: 'sm', draft: false },
});

export type KindTileVariantProps = VariantProps<typeof kindTileVariants>;
export type KindTileSize = NonNullable<KindTileVariantProps['size']>;

/** soft = the category face with its ink; solid = the category solid fill with its on colour. */
export type KindTileVariant = 'soft' | 'solid';

/**
 * The colour classes of a tile. draft drops the face and keeps the ink, which also colours the dashed edge (currentColor).
 * block has no hue: its soft face is surface-muted with text-secondary (categoryFaceClass / categoryInkClass).
 */
export function kindTileToneClass(key: CategoryKey, variant: KindTileVariant, draft: boolean): string {
  if (draft) return `bg-transparent ${categoryInkClass[key]}`;
  if (variant === 'solid') return `${categorySolidClass[key]} ${categoryOnSolidClass[key]}`;
  return `${categoryFaceClass[key]} ${categoryInkClass[key]}`;
}
