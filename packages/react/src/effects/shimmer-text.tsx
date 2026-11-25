'use client';

// Shimmer text: quiet text with a soft band of light that sweeps across it while something is working.
// The text itself is plain (text-tertiary). The band is a second, aria-hidden copy of the text laid on top, painted with
// a moving gradient clipped to the glyphs, so screen readers read the text once.
// Reduced motion (app setting or OS) and `active={false}` show the plain text only, with no overlay.

import type { ReactNode } from 'react';
import { cn } from '../lib/cn.ts';
import { motion } from '../lib/motion.ts';
import { useMotionReduced } from '../lib/motion-presets.tsx';

export interface ShimmerTextProps {
  /** The words. A string, so the overlay can repeat it. */
  readonly children: string;
  /** false shows the plain text (the work is done). Default true. */
  readonly active?: boolean | undefined;
  readonly className?: string | undefined;
}

/** Seconds for one sweep. Matches the shimmer duration token (2200 ms). */
const SWEEP = 2.2;

const BAND =
  'pointer-events-none absolute inset-0 bg-no-repeat bg-clip-text text-transparent [background-size:400%_100%] ' +
  '[background-image:linear-gradient(90deg,transparent_0%,transparent_40%,var(--cs-color-text)_50%,transparent_60%,transparent_100%)]';

/** Text with a light band that sweeps over it. Use it for a live verb such as "Thinking". */
export function ShimmerText({ children, active = true, className }: ShimmerTextProps): ReactNode {
  const reduced = useMotionReduced();
  const moving = active && !reduced;
  return (
    <span
      data-slot="shimmer-text"
      data-active={moving ? 'true' : 'false'}
      className={cn('relative inline-block text-text-tertiary', className)}
    >
      {children}
      {moving ? (
        <motion.span
          aria-hidden
          data-slot="shimmer-text-band"
          className={BAND}
          initial={{ backgroundPosition: '100% 0' }}
          animate={{ backgroundPosition: '0% 0' }}
          transition={{ duration: SWEEP, ease: 'linear', repeat: Infinity }}
        >
          {children}
        </motion.span>
      ) : null}
    </span>
  );
}
