'use client';
import { Children, type ComponentProps, type ReactNode } from 'react';
import { Command } from '../../icons/index.ts';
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

/**
 * Splits a string child into text runs and symbol keys. Each run is a box trimmed to the cap height (text-box), so the ink of
 * the letters, not the empty ascender space, is what sits at the centre of the cap, on the same centre line as an svg icon
 * (whose box is one line high). A symbol key draws a step larger than the letters.
 */
function withGlyphs(child: ReactNode): ReactNode {
  if (typeof child !== 'string') return child;
  return child.split(GLYPH).filter(part => part !== '').map((part, i) => (
    // ⌘ is not in the UI font: the fallback font draws it about 1px off the cap centre and differently per platform, so it is the Command icon (one text line high, centred like any icon). The symbol stays in the text for screen readers.
    part === '⌘'
      ? <span key={i} data-slot="kbd-glyph" className="inline-flex"><Command aria-hidden /><span className="sr-only">⌘</span></span>
      : GLYPH.test(part)
      ? <span key={i} data-slot="kbd-glyph" className="inline-block text-[1.2em] leading-none [text-box:trim-both_cap_alphabetic]">{part}</span>
      : <span key={i} data-slot="kbd-text" className="inline-block [text-box:trim-both_cap_alphabetic]">{part}</span>
  ));
}

/** A keyboard key or shortcut chord, e.g. <Kbd>⌘K</Kbd>. Symbol keys and svg icons are drawn a step larger than the letters; an svg icon's box is one text line high, so icon and text share one centre line. */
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
