'use client';
import * as HC from '@radix-ui/react-hover-card';
import * as P from '@radix-ui/react-popover';
import { createContext, useContext, useEffect, useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { X } from '../../icons/index.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { defined } from '../../lib/defined.ts';
import { ToneScopeContext } from '../../lib/tone-scope.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { usePresence } from '../../hooks/use-presence.ts';
import { popoverArrow, popoverTriggerClass, popoverVariants, type PopoverSize } from './popover.variants.ts';

type Side = 'top' | 'bottom' | 'left' | 'right';
type Align = 'start' | 'center' | 'end';

export interface PopoverProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** Status colour: the rim (solid, outline, ghost) or the wash (soft). Default neutral. */
  tone?: Tone2;
  /** Panel emphasis: solid (default), subtle, soft, outline or ghost. */
  variant?: Variant2;
  /** Corner radius of the panel. Default md. */
  radius?: BlockRadius2;
  /** Elevation of the panel. Default md; a ghost panel defaults to none. */
  shadow?: Shadow2;
  /** Panel width and inset. Default md. */
  size?: PopoverSize;
  /** How it opens: press (Popover) or hover/focus (HoverCard). */
  trigger?: 'click' | 'hover';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The element the panel hangs from (rendered with asChild). */
  anchor?: ReactNode;
  side?: Side;
  align?: Align;
  /** Header title: a semibold heading that names the panel, with the close button at its end. A panel without one holds only its content. */
  title?: ReactNode;
  /** Close button at the end of the header (click and inline panels only). Needs closeLabel; without it no button is rendered. */
  showClose?: boolean;
  /** aria-label of the close button; supplied by the consumer. */
  closeLabel?: string;
  /** Show the pointer arrow. Off by default: a panel floats clear of its anchor (a tooltip is the one that points). */
  arrow?: boolean;
  /** Hover only: ms before opening. */
  openDelay?: number;
  /** Hover only: ms before closing. */
  closeDelay?: number;
  /** Render the surface in place, open, directly after the anchor; no portal or positioning. */
  inline?: boolean;
  children?: ReactNode;
}

interface TitleCtx { id: string; register: (on: boolean) => void }
const TitleContext = createContext<TitleCtx | null>(null);

const GAP = 10;

/** Floating panel anchored to an element; opens on press (popover) or hover/focus (hover card). */
export function Popover({ trigger = 'click', size, tone, variant, radius, shadow, open, defaultOpen, onOpenChange, anchor, side = 'bottom', align = 'start', title, showClose = false, closeLabel, arrow = false, openDelay = 320, closeDelay = 120, inline = false, className, children, onKeyDown, ...props }: PopoverProps) {
  const id = useId();
  const [titled, setTitled] = useState(false);
  const ctx: TitleCtx = { id, register: setTitled };
  const [shown, setShown] = useControllableState<boolean>({ value: open, defaultValue: defaultOpen ?? true, onChange: onOpenChange });
  // Inline: the panel stays mounted while it exits (data-state closed, inert), then leaves the DOM.
  const presence = usePresence(inline && shown ? ['popover'] : [], key => key);
  const entry = presence.entries[0];
  // A ghost panel sits flat: unless a shadow is given, the elevation drops with the variant.
  const classes = cn(popoverVariants({ size, tone, variant, radius, shadow: shadow ?? (variant === 'ghost' ? 'none' : undefined) }), popoverTriggerClass[trigger], className);
  const withContent = (close: ReactNode) => (
    <TitleContext.Provider value={ctx}>
      {(title != null || close != null) && (
        <div data-slot="popover-header" className="flex items-center gap-8">
          {title != null ? <PopoverTitle className="min-w-0 flex-1">{title}</PopoverTitle> : <span aria-hidden className="flex-1" />}
          {close}
        </div>
      )}
      <div data-slot="popover-body" className="-m-4 grid min-h-0 gap-10 overflow-y-auto p-4">{children}</div>
      {arrow && <span data-slot="popover-arrow" aria-hidden className={popoverArrow()} />}
    </TitleContext.Provider>
  );
  const closeButton = (onClick?: () => void) => (
    <IconButton data-slot="popover-close" size="xs" label={closeLabel ?? ''} {...(onClick ? { onClick } : {})}><X /></IconButton>
  );
  const canClose = showClose && closeLabel !== undefined;
  const common = { 'data-size': size ?? 'md', 'data-trigger': trigger, 'aria-labelledby': titled ? id : undefined, className: classes, ...props };

  if (inline) {
    const keys = (e: KeyboardEvent<HTMLDivElement>) => { onKeyDown?.(e); if (e.key === 'Escape') setShown(false); };
    return (
      <>
        {anchor}
        {entry && (
          <div
            data-slot="popover" role="dialog" tabIndex={-1} data-side={side} data-align={align}
            data-state={entry.present ? 'open' : 'closed'} inert={!entry.present || undefined} aria-hidden={!entry.present || undefined}
            {...common}
            className={cn(classes, 'data-[state=closed]:pointer-events-none')}
            onAnimationEnd={e => { props.onAnimationEnd?.(e); if (!entry.present && e.target === e.currentTarget) presence.exited(entry.key); }}
            onKeyDown={keys}
          >{withContent(canClose ? closeButton(() => setShown(false)) : null)}</div>
        )}
      </>
    );
  }

  if (trigger === 'hover') {
    return (
      <HC.Root {...defined({ open, defaultOpen, onOpenChange })} openDelay={openDelay} closeDelay={closeDelay}>
        {anchor != null && <HC.Trigger asChild>{anchor}</HC.Trigger>}
        <HC.Portal>
          <HC.Content data-slot="popover" side={side} align={align} sideOffset={GAP} onKeyDown={onKeyDown} {...common}><ToneScopeContext value={null}>{withContent(null)}</ToneScopeContext></HC.Content>
        </HC.Portal>
      </HC.Root>
    );
  }
  return (
    <P.Root {...defined({ open, defaultOpen, onOpenChange })}>
      {anchor != null && <P.Trigger asChild>{anchor}</P.Trigger>}
      <P.Portal>
        <P.Content data-slot="popover" side={side} align={align} sideOffset={GAP} onKeyDown={onKeyDown} {...common}><ToneScopeContext value={null}>{withContent(canClose ? <P.Close asChild>{closeButton()}</P.Close> : null)}</ToneScopeContext></P.Content>
      </P.Portal>
    </P.Root>
  );
}

/** Semibold heading; names the panel (aria-labelledby). */
export function PopoverTitle({ className, ...props }: ComponentProps<'b'>) {
  const t = useContext(TitleContext);
  useEffect(() => { t?.register(true); return () => t?.register(false); }, [t?.register]);
  return <b id={t?.id} data-slot="popover-title" className={cn('text-body font-semibold text-text', className)} {...props} />;
}

/** Secondary supporting text. */
export function PopoverDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="popover-description" className={cn('m-0 text-body text-text-tertiary', className)} {...props} />;
}
