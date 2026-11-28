import type { ComponentProps, JSX } from 'react';
import { cn } from '../lib/cn.ts';
import { categoryKey, categoryMarkClass, type CategoryKind } from '../lib/category.ts';
import { kindGlyphVariants, type KindGlyphSize } from './kind-glyph.variants.ts';

// The strokes of each kind on a 12-unit grid: inject an arrow into a bar, hook a diamond door, drive a double chevron,
// tool a plug, block a square split in two. Horizontal and vertical strokes sit on half units so a 1px line stays sharp.
const KIND_PATHS: Readonly<Record<CategoryKind, readonly string[]>> = {
  inject: ['M1.5 6h6', 'M5 3.5 7.5 6 5 8.5', 'M10.5 2v8'],
  hook: ['M6 1.6 10.4 6 6 10.4 1.6 6Z', 'M6 4.5v3'],
  drive: ['M2.2 2.6 5.6 6 2.2 9.4', 'M6.4 2.6 9.8 6 6.4 9.4'],
  tool: ['M4 1.5v2.5M8 1.5v2.5', 'M2.5 4h7v1.5a3.5 3.5 0 0 1-7 0Z', 'M6 9v1.5'],
  block: [
    'M3.5 2h5A1.5 1.5 0 0 1 10 3.5v5A1.5 1.5 0 0 1 8.5 10h-5A1.5 1.5 0 0 1 2 8.5v-5A1.5 1.5 0 0 1 3.5 2Z',
    'M2 6h8',
  ],
};

export interface KindGlyphProps extends Omit<ComponentProps<'svg'>, 'children'> {
  /** Content kind of the plugin. Picks the drawing and, with colored, the category hue. */
  kind: CategoryKind;
  /** Icon size on the icon scale: xs 12 (default), sm 14, md 16, lg 20 px. */
  size?: KindGlyphSize;
  /** true (default) takes the kind's mark colour. false inherits the text colour (currentColor), for a coloured face or a tinted row. */
  colored?: boolean;
  /** Accessible name. Given: role img with this label. Unset: the glyph is decorative (aria-hidden). */
  title?: string;
}

/** A plugin kind as a small line glyph: 1px strokes in currentColor, round caps and joins. */
export function KindGlyph({
  kind,
  size,
  colored = true,
  title,
  className,
  ...props
}: KindGlyphProps): JSX.Element {
  const labelled = title !== undefined;
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={labelled ? 'img' : undefined}
      aria-label={title}
      aria-hidden={labelled ? undefined : true}
      data-slot="kind-glyph"
      data-kind={kind}
      className={cn(
        kindGlyphVariants({ size }),
        colored && categoryMarkClass[categoryKey(kind)],
        className,
      )}
      {...props}
    >
      {KIND_PATHS[kind].map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
