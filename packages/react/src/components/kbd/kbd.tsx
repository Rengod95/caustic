'use client';
import { Children, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { kbdVariants, type KbdSize } from './kbd.variants.ts';

export interface KbdProps extends ComponentProps<'kbd'> {
  /** Colour family of the cap. neutral is the resting key; a status tone colours the cap. */
  tone?: Tone2;
  /** Emphasis: solid ink, subtle (soft face with an edge), soft, outline (the resting key, default), ghost. */
  variant?: Variant2;
  /** Cap height on the tag scale: xs 20 (default), sm 24, md 28, lg 32. */
  size?: KbdSize;
  /** Corner radius token. sm by default; full is allowed (a key is one piece). */
  radius?: Radius2;
}

/** Symbol keys that draw smaller than the letters beside them: modifiers, return, delete, tab and the arrows. */
const GLYPH = /([⌘⇧⌥⌃⎋↵⏎⌫⌦⇥←→↑↓])/u;

/** Splits a string child so each symbol key becomes a slightly larger, line-box-centred glyph next to the text. */
function withGlyphs(child: ReactNode): ReactNode {
  if (typeof child !== 'string') return child;
  return child.split(GLYPH).map((part, i) => (
    GLYPH.test(part)
      ? <span key={i} data-slot="kbd-glyph" className="inline-grid h-[1em] place-items-center text-[1.2em] leading-none">{part}</span>
      : part
  ));
}

/** A keyboard key or shortcut chord, e.g. <Kbd>⌘K</Kbd>. Symbol keys and svg icons are drawn a step larger than the letters. */
export function Kbd({ tone, variant, size, radius, className, children, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(kbdVariants({ tone, variant, size, radius }), className)}
      {...props}
    >
      {Children.map(children, withGlyphs)}
    </kbd>
  );
}
