'use client';

import type { ReactNode } from 'react';
import { cn } from '../lib/cn.ts';

/**
 * A check mark that draws itself. With `draw` set, the stroke is drawn from its start to its end in 280 ms with a dash offset (drawn-check.css).
 * Without it, the check shows finished. Set `draw` only on the render where the state changes,
 * so a check that is already there does not replay. Reduced motion shows the finished check at once.
 */
export function DrawnCheck(props: {
  /** Reveal the stroke now. Pass true only on the render where the state changes. */
  readonly draw: boolean;
  readonly className?: string | undefined;
  /** Stroke width in SVG units on the 24-unit grid. Defaults to 1.5. Bold callers pass a larger value. */
  readonly strokeWidth?: number | undefined;
}): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      data-slot="drawn-check"
      data-draw={props.draw ? 'true' : undefined}
      className={cn('drawn-check', props.className)}
    >
      <path d="M4 12.6111L8.92308 17.5L20 6.5" pathLength={1} />
    </svg>
  );
}
