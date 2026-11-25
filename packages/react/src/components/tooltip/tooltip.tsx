'use client';
import * as T from '@radix-ui/react-tooltip';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Shadow, Size2, Tone, Variant } from '../../lib/common-props.ts';
import { defined } from '../../lib/defined.ts';
import { Kbd } from '../kbd/kbd.tsx';
import { tooltipArrow, tooltipVariants } from './tooltip.variants.ts';

export interface TooltipProps extends Omit<ComponentProps<typeof T.Content>, 'content' | 'children'> {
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
  /** Hover delay in ms before opening. */
  delayDuration?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render the bubble in place without a portal (docs, previews). */
  inline?: boolean;
  /** Height and type of the bubble: xs and sm 24, md 28, lg 32. */
  size?: Exclude<Size2, 'xl'>;
  /** @deprecated 1.0 value, removed in phase 5. The bubble is always the inverse surface; the value has no effect. */
  tone?: Tone;
  /** @deprecated 1.0 value, removed in phase 5. The bubble is always the inverse surface; the value has no effect. */
  variant?: Variant;
  /** @deprecated 1.0 value, removed in phase 5. The bubble keeps its own corner; the value has no effect. */
  radius?: Radius;
  /** @deprecated 1.0 value, removed in phase 5. The bubble keeps its own elevation; the value has no effect. */
  shadow?: Shadow;
  /** The trigger element. */
  children: ReactElement;
}

/** Inverse ink bubble that names an icon-only control. Wraps its trigger; never interactive. */
export function Tooltip({
  content, shortcut, side = 'top', align = 'center', arrow = false, sideOffset = arrow ? 10 : 6, delayDuration = 400,
  open, defaultOpen = false, onOpenChange, inline = false, size, tone: _tone, variant: _variant, radius: _radius, shadow: _shadow,
  className, children, ...props
}: TooltipProps) {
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
      {shortcut ? <Kbd data-slot="tooltip-shortcut" className="bg-transparent text-caption font-semibold text-text-inverse shadow-none">{shortcut}</Kbd> : null}
      {arrow ? <T.Arrow asChild width={8} height={8}><span data-slot="tooltip-arrow" className={tooltipArrow()} /></T.Arrow> : null}
    </T.Content>
  );
  return (
    <T.Provider delayDuration={delayDuration}>
      <T.Root {...defined({ open, defaultOpen, onOpenChange })} delayDuration={delayDuration}>
        <T.Trigger asChild data-slot="tooltip-trigger">{children}</T.Trigger>
        {inline ? bubble : <T.Portal>{bubble}</T.Portal>}
      </T.Root>
    </T.Provider>
  );
}
