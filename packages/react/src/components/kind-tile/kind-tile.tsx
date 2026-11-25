import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2 } from '../../lib/common-props.ts';
import { categoryKey, type CategoryIndex, type CategoryKind } from '../kind-glyph/category.ts';
import { KindGlyph } from '../kind-glyph/kind-glyph.tsx';
import type { KindGlyphSize } from '../kind-glyph/kind-glyph.variants.ts';
import { kindTileToneClass, kindTileVariants, type KindTileSize, type KindTileVariant } from './kind-tile.variants.ts';

// The glyph size for each tile size: the tile is 20 / 24 / 28 / 32, the glyph 12 / 12 / 14 / 16 (icon scale).
const GLYPH_SIZE: Readonly<Record<KindTileSize, KindGlyphSize>> = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'md' };

export interface KindTileProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Content kind. Picks the glyph and, unless category is set, the hue. */
  kind: CategoryKind;
  /** Hue by index (1 green … 9 pink). Overrides the kind hue; the glyph still comes from kind. */
  category?: CategoryIndex;
  /** Tile box on the tag scale: xs 20, sm 24, md 28 (default), lg 32. The glyph is 12, 12, 14, 16. */
  size?: KindTileSize;
  /** Corner radius token. sm by default; full is allowed because a tile is one piece. */
  radius?: Radius2;
  /** soft (default) = category face with its ink; solid = category fill with its on colour. */
  variant?: KindTileVariant;
  /** A dashed 1px edge in the ink colour on a transparent face: a planned or unsaved kind. */
  draft?: boolean;
  /** Accessible name. Given: role img with this label. Unset: the tile is decorative (aria-hidden). */
  title?: string;
}

/** A plugin kind as a square mark: the kind glyph on the kind's category face. */
export function KindTile({ kind, category, size, radius, variant, draft, title, className, ...props }: KindTileProps) {
  const labelled = title !== undefined;
  const sz: KindTileSize = size ?? 'md';
  const v: KindTileVariant = variant ?? 'soft';
  const isDraft = draft === true;
  return (
    <span
      role={labelled ? 'img' : undefined}
      aria-label={title}
      aria-hidden={labelled ? undefined : true}
      data-slot="kind-tile"
      data-kind={kind}
      data-variant={v}
      data-size={sz}
      className={cn(kindTileVariants({ size: sz, radius, draft: isDraft }), kindTileToneClass(categoryKey(category ?? kind), v, isDraft), className)}
      {...props}
    >
      <KindGlyph kind={kind} size={GLYPH_SIZE[sz]} colored={false} data-slot="kind-tile-glyph" />
    </span>
  );
}
