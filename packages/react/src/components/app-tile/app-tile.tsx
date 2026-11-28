'use client';
import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ComponentProps, ReactNode, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  appTileDescription,
  appTileFace,
  appTileGlyph,
  appTileHead,
  appTileMeta,
  appTileRoot,
  appTileText,
  appTileTitle,
  appTileTrailing,
} from './app-tile.variants.ts';

export interface AppTileProps extends Omit<ComponentProps<'button'>, 'title' | 'children'> {
  /** The glyph: an icon, a monogram or an image, drawn centred in a 36px box. */
  icon?: ReactNode;
  /** The name. One line, truncated. */
  title: ReactNode;
  /** The description. Two lines, then clamped. */
  description?: ReactNode;
  /** Dims the glyph and the name (an app that is switched off). */
  muted?: boolean;
  /** Free content at the top right, level with the glyph (a mark, a badge, or a Menu that owns its own open state). It sits beside the tile target, not inside it, so an interactive child never nests in the button. The tile draws nothing here by itself. */
  trailing?: ReactNode;
  /** Free content on its own line under the description (a status line, a meta text). The tile draws nothing here by itself. */
  meta?: ReactNode;
  /** Renders the tile as its single child (e.g. an `<a href>`) instead of a button. The tile content is placed inside it. */
  asChild?: boolean;
  /** With asChild: the element to render as. */
  children?: ReactNode;
}

/**
 * The tile card: one target with a glyph, a name and a description, for an app, a plugin or a link. Free slots (trailing, meta) take
 * whatever the caller needs. The tile is one target; the trailing slot sits beside it (never nested),
 * so a Menu placed there is a separate tab stop, owns its open state and its choices never reach the tile's click.
 */
export function AppTile({
  icon,
  title,
  description,
  trailing,
  meta,
  muted = false,
  asChild = false,
  className,
  children,
  ...props
}: AppTileProps): JSX.Element {
  const content = (
    <>
      {icon !== null && icon !== undefined && (
        <span data-slot="app-tile-head" className={appTileHead}>
          <span data-slot="app-tile-glyph" aria-hidden="true" className={appTileGlyph({ muted })}>
            {icon}
          </span>
        </span>
      )}
      <span data-slot="app-tile-text" className={appTileText}>
        <span data-slot="app-tile-title" className={appTileTitle({ muted })}>
          {title}
        </span>
        {description !== null && description !== undefined && (
          <span data-slot="app-tile-description" className={appTileDescription}>
            {description}
          </span>
        )}
      </span>
      {meta !== null && meta !== undefined && (
        <span data-slot="app-tile-meta" className={appTileMeta}>
          {meta}
        </span>
      )}
    </>
  );
  const faceProps = {
    'data-slot': 'app-tile-face',
    className: cn(appTileFace(), className),
  };
  return (
    <div data-slot="app-tile" data-muted={muted || undefined} className={appTileRoot}>
      {asChild ? (
        <Slot {...faceProps} {...props}>
          <Slottable>{children}</Slottable>
          {content}
        </Slot>
      ) : (
        <button type="button" {...faceProps} {...props}>
          {content}
        </button>
      )}
      {/* The trailing slot is a sibling of the tile target: an interactive child (a Menu) never nests in the button and never reaches its click. */}
      {trailing !== null && trailing !== undefined && (
        <div data-slot="app-tile-trailing" className={appTileTrailing}>
          {trailing}
        </div>
      )}
    </div>
  );
}
