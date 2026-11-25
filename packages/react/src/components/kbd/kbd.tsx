'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { kbdVariants, toRadius2, toTone2, type KbdSize, type LegacyRadius, type LegacyTone } from './kbd.variants.ts';

export interface KbdProps extends ComponentProps<'kbd'> {
  /** Colour family of the cap. neutral is the resting key; a status tone colours the cap. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis: solid ink, subtle (soft face with an edge), soft, outline (the resting key, default), ghost. */
  variant?: Variant2;
  /** Cap height on the tag scale: xs 20 (default), sm 24, md 28, lg 32. */
  size?: KbdSize;
  /** Corner radius token. sm by default; full is allowed (a key is one piece). */
  radius?: Radius2 | LegacyRadius;
}

/** A keyboard key or shortcut chord, e.g. <Kbd>⌘K</Kbd>. */
export function Kbd({ tone, variant, size, radius, className, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(kbdVariants({ tone: toTone2(tone), variant, size, radius: toRadius2(radius) }), className)}
      {...props}
    />
  );
}
