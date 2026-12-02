'use client';
import * as T from '@radix-ui/react-tooltip';
import type { ComponentProps, ReactElement, ReactNode, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Size } from '../../lib/common-props.ts';
import { defined } from '../../lib/defined.ts';
import { Kbd } from '../kbd/kbd.tsx';
import { tooltipArrow, tooltipVariants } from './tooltip.variants.ts';

export interface TooltipProps extends Omit<
  ComponentProps<typeof T.Content>,
  'content' | 'children'
> {
  /** The text. */
  content: ReactNode;
  /** Chord shown in a Kbd after the text, e.g. ⌘Z. */
  shortcut?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  /** Show the 8px arrow (off by default: the bubble sits close to its trigger instead). */
  arrow?: boolean;
  /** Distance between trigger and bubble in px: 6 without the arrow, 10 with it (includes the 4px arrow). */
  sideOffset?: number;
  /** Hover delay in ms before opening (250; was 400). Moving to a neighbouring tooltip within skipDelayDuration opens it at once. */
  delayDuration?: number;
  /** After one tooltip closes, ms during which the next tooltip opens with no delay. */
  skipDelayDuration?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render the bubble in place without a portal (docs, previews). */
  inline?: boolean;
  /** Height and type of the bubble: xs and sm 24, md 28, lg 32. */
  size?: Exclude<Size, 'xl'>;
  /** The trigger element. */
  children: ReactElement;
}

/** Inverse ink bubble that names an icon-only control. Wraps its trigger; never interactive. */
export function Tooltip({
  content,
  shortcut,
  side = 'top',
  align = 'center',
  arrow = false,
  sideOffset = arrow ? 10 : 6,
  delayDuration = 250,
  skipDelayDuration = 300,
  open,
  defaultOpen = false,
  onOpenChange,
  inline = false,
  size,
  className,
  children,
  ...props
}: TooltipProps): JSX.Element {
  const bubble = (
    <T.Content
      data-slot="tooltip"
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cn(tooltipVariants({ size }), className)}
      {...props}
    >
      {content}
      {/* The chord steps down to the caption role so the name leads (owner 2026-10-28). The 2.0 palette has no inverse plate, so it sits as text. */}
      {shortcut ? (
        <Kbd
          data-slot="tooltip-shortcut"
          className="border-transparent bg-transparent px-0 text-caption font-medium text-text-inverse-secondary shadow-none"
        >
          {shortcut}
        </Kbd>
      ) : null}
      {arrow ? (
        <T.Arrow asChild width={8} height={8}>
          <span data-slot="tooltip-arrow" className={tooltipArrow()} />
        </T.Arrow>
      ) : null}
    </T.Content>
  );
  return (
    <T.Provider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
      <T.Root {...defined({ open, defaultOpen, onOpenChange })} delayDuration={delayDuration}>
        <T.Trigger asChild data-slot="tooltip-trigger">
          {children}
        </T.Trigger>
        {inline ? bubble : <T.Portal>{bubble}</T.Portal>}
      </T.Root>
    </T.Provider>
  );
}
