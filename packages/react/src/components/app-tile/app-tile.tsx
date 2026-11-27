'use client';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { DotOrb, Ellipsis, customIcon, type DotOrbTone } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import { Menu } from '../menu/menu.tsx';
import { Tooltip } from '../tooltip/tooltip.tsx';
import {
  appTileDescription, appTileFace, appTileGlyph, appTileHead, appTileMarks, appTileMenu, appTileOrb, appTilePin, appTileRoot, appTileTitle,
} from './app-tile.variants.ts';

/** The pin mark (a drawn pushpin on the 24 grid). */
const PinMark = customIcon('Pin', (
  <>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </>
));

/** The orb at the end of the glyph row: the tone of the status. */
export type AppTileStatus = Exclude<DotOrbTone, 'current'>;

export interface AppTileProps extends Omit<ComponentProps<'button'>, 'title' | 'children'> {
  /** The glyph: an icon, a monogram or an image, drawn centred in a 36px box. */
  icon?: ReactNode;
  /** The name. One line, truncated. */
  title: ReactNode;
  /** The description. Two lines, then clamped. */
  description?: ReactNode;
  /** Dims the glyph and the name (an app that is switched off). */
  muted?: boolean;
  /** Shows the pin mark before the status orb. */
  pinned?: boolean;
  /** Accessible name of the pin mark. Supply it whenever pinned. */
  pinnedLabel?: string;
  /** Shows one orb at the end of the glyph row in this tone (needs attention, problem, off). */
  status?: AppTileStatus;
  /** Spoken and tooltip text of the orb. Supply it whenever status is set. */
  statusLabel?: string;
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
 * Launcher tile: one app per tile. The tile is one target; the corner menu is a separate button beside it (never nested),
 * so both are tab stops and a menu choice never reaches the tile's click.
 */
export function AppTile({
  icon, title, description, muted = false, pinned = false, pinnedLabel, status, statusLabel, menu, menuLabel, menuOpen, onMenuOpenChange,
  asChild = false, className, children, onContextMenu, ...props
}: AppTileProps) {
  const [inner, setInner] = useState(false);
  const open = menuOpen ?? inner;
  const setOpen = (o: boolean) => { setInner(o); onMenuOpenChange?.(o); };
  const hasMenu = menu != null;
  const content = (
    <>
      <span data-slot="app-tile-head" className={cn(appTileHead, hasMenu && 'pr-32')}>
        {icon != null && <span data-slot="app-tile-glyph" aria-hidden="true" className={appTileGlyph({ muted })}>{icon}</span>}
        {(pinned || status != null) && (
          <span data-slot="app-tile-marks" className={appTileMarks}>
            {pinned && <PinMark data-slot="app-tile-pin" {...(pinnedLabel != null ? { 'aria-label': pinnedLabel } : { 'aria-hidden': true })} className={appTilePin} />}
            {status != null && (
              <Tooltip content={statusLabel} side="top">
                <span data-slot="app-tile-status" data-status={status} className="inline-flex items-center">
                  <span aria-hidden="true" className={appTileOrb({ status })}><DotOrb state="listening" tone={status} size={12} kind="mark" live={false} /></span>
                  {statusLabel != null && <span className="sr-only">{statusLabel}</span>}
                </span>
              </Tooltip>
            )}
          </span>
        )}
      </span>
      <span data-slot="app-tile-title" className={appTileTitle({ muted })}>{title}</span>
      {description != null && <span data-slot="app-tile-description" className={appTileDescription}>{description}</span>}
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
