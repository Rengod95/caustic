'use client';
import { ChevronLeft, ChevronRight } from '../../icons/index.ts';
import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Size, Variant } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { paginationButton, paginationGap, paginationStepVariants, paginationVariants } from './pagination.variants.ts';

/** variant, radius and size style every page button (the root is a bare row). */
export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'defaultValue' | 'onChange'> {
  /** Emphasis of every page button: ghost (default), soft, subtle, outline or solid. */
  variant?: Variant | undefined;
  /** Corner radius of every page button. Unset keeps sm. */
  radius?: Radius | undefined;
  /** Page button height step: xs, sm, md (default) and lg. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** Controlled current page, 1-based. */
  value?: number;
  /** Uncontrolled initial page. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Total pages. */
  pageCount?: number;
  /** Page numbers shown on each side of the current page. */
  siblingCount?: number;
  /** Prev and Next as chevron and word (text, default) or as square chevron-only buttons (icon). */
  stepLabel?: 'text' | 'icon';
}

/** Always the first and last page, the current page and its siblings; any skipped run becomes one gap. */
function pageWindow(current: number, count: number, siblings: number): (number | 'gap')[] {
  const keep = new Set<number>([1, count]);
  for (let p = current - siblings; p <= current + siblings; p++) if (p >= 1 && p <= count) keep.add(p);
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1]! > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

/** Moves between pages of a long result: numbered pages with Prev/Next. */
export function Pagination({
  value, defaultValue = 1, onValueChange, pageCount, siblingCount = 1, stepLabel = 'text', variant, radius, size,
  'aria-label': ariaLabel = 'Pagination', className, ...props
}: PaginationProps): JSX.Element {
  const count = Math.max(1, pageCount ?? 1);
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const page = Math.min(Math.max(current, 1), count);
  const go = (next: number) => setCurrent(Math.min(Math.max(next, 1), count));
  const button = cn(paginationButton({ variant, radius, size }));
  const step = cn(button, paginationStepVariants({ stepLabel }));
  const words = stepLabel === 'text';
  return (
    <nav data-slot="pagination" data-step-label={stepLabel} aria-label={ariaLabel} className={cn(paginationVariants(), className)} {...props}>
      <button type="button" data-slot="pagination-prev" aria-label="Previous page" disabled={page <= 1} className={step} onClick={() => go(page - 1)}>
        <ChevronLeft className="size-icon-sm" aria-hidden />{words && 'Prev'}
      </button>
      {pageWindow(page, count, siblingCount).map((p, i) => p === 'gap' ? (
        <span key={`gap-${i}`} data-slot="pagination-gap" aria-hidden="true" className={paginationGap()}>…</span>
      ) : (
        <button
          key={p} type="button" data-slot="pagination-page" className={button}
          aria-current={p === page ? 'page' : undefined} aria-label={p === page ? undefined : `Page ${p}`}
          onClick={() => go(p)}
        >
          {p}
        </button>
      ))}
      <button type="button" data-slot="pagination-next" aria-label="Next page" disabled={page >= count} className={step} onClick={() => go(page + 1)}>
        {words && 'Next'}<ChevronRight className="size-icon-sm" aria-hidden />
      </button>
    </nav>
  );
}
