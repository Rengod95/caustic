'use client';
import * as DM from '@radix-ui/react-dropdown-menu';
import { createContext, useCallback, useContext, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Radius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { defined } from '../../lib/defined.ts';
import { AnimatePresence, motion, useIsPresent } from '../../lib/motion.ts';
import { surfaceItemVariantsOf, surfaceVariantsOf, useMotionReduced } from '../../lib/motion-presets.tsx';
import { ToneScopeContext } from '../../lib/tone-scope.ts';
import { useRovingItems } from '../../hooks/use-roving-items.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { menuEndVariants, menuHeadingVariants, menuIconVariants, menuItemVariants, menuSeparatorVariants, menuSurfaceVariants, menuTone, type LegacyRadius, type LegacyShadow, type LegacyTone } from './menu.variants.ts';

/** Item height and type of every MenuItem: xs, sm, md, lg. */
export type MenuSize = 'xs' | 'sm' | 'md' | 'lg';

interface MenuContextValue { inline: boolean; close: () => void; size: MenuSize; reduced: boolean }
const MenuContext = createContext<MenuContextValue>({ inline: false, close: () => {}, size: 'xs', reduced: false });
const GroupContext = createContext<string | undefined>(undefined);

export interface MenuItemProps extends Omit<ComponentProps<'button'>, 'onSelect' | 'color'> {
  /** Marks the chosen item (fill-selected; the check goes in the icon slot); sets aria-checked on radio / checkbox roles. */
  selected?: boolean;
  /** Colour family of the label and icon; danger = destructive item. */
  tone?: Tone2 | LegacyTone | 'default';
  /** Not activatable; label, icon and end take the disabled-text colour and the tone drops. */
  disabled?: boolean;
  /** Leading icon or swatch. */
  icon?: ReactNode;
  /** Trailing meta text or Kbd chord. */
  end?: ReactNode;
  /** Activated by pointer, Enter or Space. Call preventDefault() to keep the menu open. */
  onSelect?: (event: Event) => void;
}

export interface MenuProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'dir'> {
  /** Status colour: the rim (solid, outline, ghost) or the wash (soft). Default neutral. */
  tone?: Tone2 | LegacyTone;
  /** Surface emphasis: solid (default), subtle, soft, outline or ghost. Subtle is the soft surface with a 1px edge in the tone. */
  variant?: Variant2;
  /** Corner radius of the surface. Default md. */
  radius?: BlockRadius2 | LegacyRadius;
  /** Elevation of the surface. Default md; a ghost menu defaults to none. */
  shadow?: Shadow2 | LegacyShadow;
  /** Height and type of every MenuItem. Default md. */
  size?: MenuSize;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the menu (rendered with asChild). A field-looking trigger is a PickerTrigger. */
  trigger?: ReactNode;
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  /** Render the surface in place, open, without portal, positioning or outside-press dismissal. */
  inline?: boolean;
}

const ITEMS = '[role^="menuitem"]:not([aria-disabled="true"])';

/**
 * The inline surface. It reads its exit state from the AnimatePresence above it: while it fades out it is inert and
 * hidden from assistive tech. Motion's own drag handlers are left out, since they would replace the DOM ones.
 */
function InlineSurface({ children, ...props }: Omit<ComponentProps<'div'>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'>) {
  const present = useIsPresent();
  const reduced = useMotionReduced();
  return (
    <motion.div variants={surfaceVariantsOf(reduced)} initial="hidden" animate="shown" exit="gone" {...props} data-state={present ? 'open' : 'closed'} inert={!present || undefined} aria-hidden={!present || undefined}>
      {children}
    </motion.div>
  );
}

/** Floating menu. tone, variant, radius and shadow style the surface; size sets the item height of every MenuItem. */
export function Menu({ open, defaultOpen, onOpenChange, trigger, side = 'bottom', align = 'start', inline = false, tone, variant, radius, shadow, size = 'xs', className, children, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, onAnimationStart: _onAnimationStart, ...props }: MenuProps) {
  // A floating menu starts closed, as Radix does. An inline one (a specimen) starts open.
  const [isOpen, setOpen] = useControllableState<boolean>({ value: open, defaultValue: defaultOpen ?? inline, onChange: onOpenChange });
  const reduced = useMotionReduced();
  const close = useCallback(() => setOpen(false), [setOpen]);
  const onKeyDown = useRovingItems({ selector: ITEMS, onEscape: close, onTab: close, onKeyDown: props.onKeyDown });
  // A ghost menu sits flat: unless a shadow is given, the elevation drops with the variant. motion/react animates the surface, so its CSS enter is off.
  const surface = menuSurfaceVariants({ tone, variant, radius, shadow: shadow ?? (variant === 'ghost' ? 'none' : undefined), enter: 'none' });

  if (!inline) {
    return (
      <MenuContext.Provider value={{ inline: false, close: () => {}, size, reduced }}>
        <DM.Root open={isOpen} onOpenChange={setOpen}>
          {trigger != null && <DM.Trigger asChild>{trigger}</DM.Trigger>}
          {/* The portal and the content stay mounted while the exit plays. AnimatePresence removes the content when the exit ends. */}
          <DM.Portal forceMount>
            <AnimatePresence>
              {isOpen && (
                <DM.Content key="menu" forceMount asChild side={side} align={align} sideOffset={6} {...props}>
                  <motion.div data-slot="menu" variants={surfaceVariantsOf(reduced)} initial="hidden" animate="shown" exit="gone" className={cn(surface, 'z-60 flex flex-col gap-4 origin-(--radix-dropdown-menu-content-transform-origin)', className)}>
                    <ToneScopeContext value={null}>{children}</ToneScopeContext>
                  </motion.div>
                </DM.Content>
              )}
            </AnimatePresence>
          </DM.Portal>
        </DM.Root>
      </MenuContext.Provider>
    );
  }

  return (
    <MenuContext.Provider value={{ inline: true, close, size, reduced }}>
      <AnimatePresence>
        {isOpen && (
          <InlineSurface
            key="menu" role="menu" aria-orientation="vertical" tabIndex={-1} data-slot="menu" data-inline=""
            className={cn(surface, 'flex flex-col gap-4 data-[state=closed]:pointer-events-none', className)}
            {...props}
            onKeyDown={onKeyDown}
          >
            {children}
          </InlineSurface>
        )}
      </AnimatePresence>
    </MenuContext.Provider>
  );
}

/** One action or choice. Compose inside Menu. */
export function MenuItem({ selected = false, tone: toneProp, disabled = false, icon, end, onSelect, onClick, role = 'menuitem', className, children, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, onAnimationStart: _onAnimationStart, ...props }: MenuItemProps) {
  const ctx = useContext(MenuContext);
  const tone = menuTone(toneProp);
  const [highlighted, setHighlighted] = useState(false);
  const checkable = role === 'menuitemradio' || role === 'menuitemcheckbox';
  // The item has no initial or animate of its own: it follows the surface above it and rises in the surface's stagger.
  const itemMotion = surfaceItemVariantsOf(ctx.reduced);
  const shared = {
    'data-tone': tone,
    'data-selected': selected ? '' : undefined,
    'aria-checked': checkable ? selected : undefined,
    className: cn('group', menuItemVariants({ tone, size: ctx.size }), className),
  };
  const body = (
    <>
      {icon != null && <span data-slot="menu-icon" aria-hidden="true" className={menuIconVariants({ tone })}>{icon}</span>}
      <span data-slot="menu-label" className="min-w-0 truncate">{children}</span>
      {end != null && <span data-slot="menu-end" className={menuEndVariants()}>{end}</span>}
    </>
  );

  if (!ctx.inline) {
    return (
      <DM.Item asChild {...defined({ disabled, onSelect })}>
        <motion.button type="button" role={role} data-slot="menu-item" variants={itemMotion} onClick={onClick} {...shared} {...props}>{body}</motion.button>
      </DM.Item>
    );
  }
  return (
    <motion.button
      type="button" role={role} data-slot="menu-item" variants={itemMotion} tabIndex={-1} aria-disabled={disabled || undefined}
      data-disabled={disabled ? '' : undefined}
      data-highlighted={highlighted ? '' : undefined}
      onFocus={e => { setHighlighted(true); props.onFocus?.(e); }}
      onBlur={e => { setHighlighted(false); props.onBlur?.(e); }}
      onPointerMove={e => { if (!disabled && document.activeElement !== e.currentTarget) e.currentTarget.focus(); props.onPointerMove?.(e); }}
      onClick={e => {
        onClick?.(e);
        if (disabled || e.defaultPrevented) return;
        const ev = e.nativeEvent;
        onSelect?.(ev);
        if (!ev.defaultPrevented) ctx.close();
      }}
      {...shared}
      {...props}
    >
      {body}
    </motion.button>
  );
}

/** Group heading label (non-interactive). Use inside MenuGroup so the group is labelled by it. */
export function MenuHeading({ className, id, ...props }: ComponentProps<'div'>) {
  const group = useContext(GroupContext);
  return <div data-slot="menu-heading" id={id ?? group} className={cn(menuHeadingVariants({ caps: true, size: useContext(MenuContext).size }), className)} {...props} />;
}

export function MenuGroup({ children, ...props }: ComponentProps<'div'>) {
  const id = useId();
  return <GroupContext.Provider value={id}><div role="group" aria-labelledby={id} {...props}>{children}</div></GroupContext.Provider>;
}

export function MenuSeparator({ className, ...props }: ComponentProps<'div'>) {
  return <div role="separator" aria-orientation="horizontal" data-slot="menu-separator" className={cn(menuSeparatorVariants(), className)} {...props} />;
}
