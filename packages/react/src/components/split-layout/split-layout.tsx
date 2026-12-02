'use client';

import { createContext, useContext, useMemo, type ComponentProps, type JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  splitLayoutSlotVariants,
  splitLayoutVariants,
  type SplitLayoutAlign,
  type SplitLayoutGap,
  type SplitLayoutRatio,
  type SplitLayoutStackBelow,
  type SplitLayoutSticky,
} from './split-layout.variants.ts';

interface SplitLayoutContextValue {
  sticky: SplitLayoutSticky;
  stackBelow: SplitLayoutStackBelow;
}

const SplitLayoutContext = createContext<SplitLayoutContextValue>({
  sticky: 'none',
  stackBelow: 'md',
});

export interface SplitLayoutProps extends ComponentProps<'div'> {
  /** Column track ratio: equal (1:1), main-aside (1.35fr / 1fr), aside-main (1fr / 1.35fr), rail-main (sidebar-sm / 1fr), or main-toc (1fr / toc). */
  ratio?: SplitLayoutRatio;
  /** Breakpoint below which columns stack vertically: sm (640px), md (900px, default), lg (1024px), or none. */
  stackBelow?: SplitLayoutStackBelow;
  /** Pin the start or end column below the shell header once columns sit side by side. */
  sticky?: SplitLayoutSticky;
  /** Space between columns: md (12px), lg (16px), or xl (24px, default). */
  gap?: SplitLayoutGap;
  /** Cross-axis alignment of the two columns: start (default), stretch, or center. */
  align?: SplitLayoutAlign;
}

/**
 * Responsive two-column structural grid with symmetric or asymmetric track ratios and an optional sticky column.
 * Compose with SplitLayoutPrimary and SplitLayoutSecondary.
 */
export function SplitLayout({
  ratio,
  stackBelow,
  sticky,
  gap,
  align,
  className,
  children,
  ...props
}: SplitLayoutProps): JSX.Element {
  const r = ratio ?? 'equal';
  const sb = stackBelow ?? 'md';
  const st = sticky ?? 'none';
  const g = gap ?? 'xl';
  const al = align ?? 'start';

  const ctx = useMemo<SplitLayoutContextValue>(() => ({ sticky: st, stackBelow: sb }), [st, sb]);

  return (
    <SplitLayoutContext.Provider value={ctx}>
      <div
        data-slot="split-layout"
        data-ratio={r}
        data-stack-below={sb}
        data-sticky={st}
        className={cn(
          splitLayoutVariants({ ratio: r, stackBelow: sb, sticky: st, gap: g, align: al }),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </SplitLayoutContext.Provider>
  );
}

export type SplitLayoutPrimaryProps = ComponentProps<'div'>;

/** First (start) column of a SplitLayout. Sticks below the shell header when parent sticky is "start". */
export function SplitLayoutPrimary({ className, ...props }: SplitLayoutPrimaryProps): JSX.Element {
  const { sticky, stackBelow } = useContext(SplitLayoutContext);
  const pinned = sticky === 'start';
  return (
    <div
      data-slot="split-layout-primary"
      data-sticky={pinned || undefined}
      className={cn(splitLayoutSlotVariants({ pinned, stackBelow }), className)}
      {...props}
    />
  );
}

export type SplitLayoutSecondaryProps = ComponentProps<'div'>;

/** Second (end) column of a SplitLayout. Sticks below the shell header when parent sticky is "end". */
export function SplitLayoutSecondary({
  className,
  ...props
}: SplitLayoutSecondaryProps): JSX.Element {
  const { sticky, stackBelow } = useContext(SplitLayoutContext);
  const pinned = sticky === 'end';
  return (
    <div
      data-slot="split-layout-secondary"
      data-sticky={pinned || undefined}
      className={cn(splitLayoutSlotVariants({ pinned, stackBelow }), className)}
      {...props}
    />
  );
}
