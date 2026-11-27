'use client';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { Ellipsis } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import { Menu } from '../menu/menu.tsx';
import {
  appTileDescription, appTileFace, appTileGlyph, appTileHead, appTileMenu, appTileMeta, appTileRoot, appTileText, appTileTitle, appTileTrailing,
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
  /** Free content at the end of the glyph row (a mark, a status dot, a badge). The tile draws nothing here by itself. */
  trailing?: ReactNode;
  /** Free content on its own line under the description (a status line, a meta text). The tile draws nothing here by itself. */
  meta?: ReactNode;
  /** The menu items (MenuItem children). Omit for no menu. The menu opens from the corner button and from a right click on the tile. */
  menu?: ReactNode;
  /** aria-label of the corner menu button, e.g. "More actions for Notes". Supply it whenever menu is set. */
  menuLabel?: string;
  /** Menu open state (controlled). */
  menuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  /** Renders the tile as its single child (e.g. an `<a href>`) instead of a button. The tile content is placed inside it. */
  asChild?: boolean;
  /** With asChild: the element to render as. */
  children?: ReactNode;
}

/**
 * The tile card: one target with a glyph, a name and a description, for an app, a plugin or a link. Free slots (trailing, meta) take
 * whatever the caller needs. The tile is one target; the corner menu is a separate button beside it (never nested),
 * so both are tab stops and a menu choice never reaches the tile's click.
 */
export function AppTile({
  icon, title, description, trailing, meta, muted = false, menu, menuLabel, menuOpen, onMenuOpenChange,
  asChild = false, className, children, onContextMenu, ...props
}: AppTileProps) {
  const [inner, setInner] = useState(false);
  const open = menuOpen ?? inner;
  const setOpen = (o: boolean) => { setInner(o); onMenuOpenChange?.(o); };
  const hasMenu = menu != null;
  const content = (
    <>
      {(icon != null || trailing != null) && (
        <span data-slot="app-tile-head" className={cn(appTileHead, hasMenu && 'pr-32')}>
          {icon != null && <span data-slot="app-tile-glyph" aria-hidden="true" className={appTileGlyph({ muted })}>{icon}</span>}
          {trailing != null && <span data-slot="app-tile-trailing" className={appTileTrailing}>{trailing}</span>}
        </span>
      )}
      <span data-slot="app-tile-text" className={appTileText}>
        <span data-slot="app-tile-title" className={appTileTitle({ muted })}>{title}</span>
        {description != null && <span data-slot="app-tile-description" className={appTileDescription}>{description}</span>}
      </span>
      {meta != null && <span data-slot="app-tile-meta" className={appTileMeta}>{meta}</span>}
    </>
  );
  const faceProps = {
    'data-slot': 'app-tile-face',
    className: cn(appTileFace(), className),
    onContextMenu: hasMenu ? (e: Parameters<NonNullable<typeof onContextMenu>>[0]) => { onContextMenu?.(e); if (!e.defaultPrevented) { e.preventDefault(); setOpen(true); } } : onContextMenu,
  };
  return (
    <div data-slot="app-tile" data-muted={muted || undefined} className={appTileRoot}>
      {asChild
        ? <Slot {...faceProps} {...props}><Slottable>{children}</Slottable>{content}</Slot>
        : <button type="button" {...faceProps} {...props}>{content}</button>}
      {/* The menu is a sibling of the tile target: a menu choice never bubbles into the tile's click, and no button nests in a button. */}
      {hasMenu && (
        <div data-slot="app-tile-menu" className={appTileMenu}>
          <Menu size="sm" align="end" open={open} onOpenChange={setOpen} aria-label={menuLabel}
            trigger={<IconButton size="xs" variant="ghost" label={menuLabel as string}><Ellipsis aria-hidden /></IconButton>}>
            {menu}
          </Menu>
        </div>
      )}
    </div>
  );
}
