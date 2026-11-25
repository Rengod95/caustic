'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { Kbd } from '../kbd/index.ts';
import { canvasHintVariants } from './canvas-hint.variants.ts';

export interface CanvasHintProps extends ComponentProps<'div'> {
  /** Status colour of the strip: the wash, the edge or the text of the tone. neutral is ink. */
  tone?: Tone2 | undefined;
  /** solid (default) = raised fill with the height shadow; subtle = soft face with a 1px inside edge; soft = soft face; outline = a 1px edge; ghost = no strip. */
  variant?: Variant2 | undefined;
  /** Corner radius of the strip; unset is md. */
  radius?: BlockRadius2 | undefined;
  /** Height shadow of the strip; unset is md. */
  shadow?: Shadow2 | undefined;
  /** Height, padding, gap and type: xs, sm, md (default), lg. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | undefined;
}

/** The key hints shown at the bottom of the canvas while a gesture runs. The canvas host centers it, 14px above the bottom edge. */
export function CanvasHint({ tone, variant, radius, shadow, size, className, ...props }: CanvasHintProps) {
  return (
    <div
      aria-hidden
      data-slot="canvas-hint"
      className={cn(canvasHintVariants({ tone, variant, radius, shadow, size }), className)}
      {...props}
    />
  );
}

export interface CanvasHintItemProps extends ComponentProps<'span'> {
  /** The key text (⇧, ⌥, esc). */
  keys: string;
}

/** One hint: a raised key cap (control.raised, control edge) and what the key does (children). */
export function CanvasHintItem({ keys, children, className, ...props }: CanvasHintItemProps) {
  return (
    <span data-slot="canvas-hint-item" className={cn('inline-flex items-center gap-4', className)} {...props}>
      <Kbd data-slot="canvas-hint-key" className="h-icon-md rounded-xs bg-surface-raised text-caption font-medium shadow-[inset_0_0_0_1px_var(--cs-color-border)]">{keys}</Kbd>
      <span data-slot="canvas-hint-label">{children}</span>
    </span>
  );
}
