import { cva } from 'class-variance-authority';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Column track proportion of the two-column split layout. */
export type SplitLayoutRatio = 'equal' | 'main-aside' | 'aside-main' | 'rail-main' | 'main-toc';

/** Viewport breakpoint below which the two columns stack vertically. */
export type SplitLayoutStackBelow = 'sm' | 'md' | 'lg' | 'none';

/** Which column sticks below the shell header while scrolling. */
export type SplitLayoutSticky = 'none' | 'start' | 'end';

/** Gap between the two columns on the canonical spacing ladder. */
export type SplitLayoutGap = 'md' | 'lg' | 'xl';

/** Cross-axis alignment of the two columns. */
export type SplitLayoutAlign = 'start' | 'stretch' | 'center';

type SplitLayoutVariantAxes = {
  ratio?: SplitLayoutRatio;
  stackBelow?: SplitLayoutStackBelow;
  sticky?: SplitLayoutSticky;
  gap?: SplitLayoutGap;
  align?: SplitLayoutAlign;
};

/**
 * Two-column responsive grid layout. Stacks into a single column below `stackBelow`, then expands into the requested
 * track ratio (`equal`, `main-aside`, `aside-main`, `rail-main`, or `main-toc`).
 */
export const splitLayoutVariants: VariantFn<SplitLayoutVariantAxes> = cva(
  'grid w-full min-w-0 grid-cols-1 font-ui text-text',
  {
    variants: {
      ratio: {
        equal: '',
        'main-aside': '',
        'aside-main': '',
        'rail-main': '',
        'main-toc': '',
      },
      stackBelow: {
        sm: '',
        md: '',
        lg: '',
        none: '',
      },
      sticky: {
        none: '',
        start: '',
        end: '',
      },
      gap: {
        md: 'gap-12',
        lg: 'gap-16',
        xl: 'gap-24',
      },
      align: {
        start: 'items-start',
        stretch: 'items-stretch',
        center: 'items-center',
      },
    },
    compoundVariants: [
      { stackBelow: 'none', ratio: 'equal', className: 'grid-cols-2' },
      {
        stackBelow: 'none',
        ratio: 'main-aside',
        className: 'grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'none',
        ratio: 'aside-main',
        className: 'grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
      },
      {
        stackBelow: 'none',
        ratio: 'rail-main',
        className: 'grid-cols-[var(--cs-shell-sidebar-sm)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'none',
        ratio: 'main-toc',
        className: 'grid-cols-[minmax(0,1fr)_var(--cs-shell-toc)]',
      },
      { stackBelow: 'sm', ratio: 'equal', className: 'min-[640px]:grid-cols-2' },
      {
        stackBelow: 'sm',
        ratio: 'main-aside',
        className: 'min-[640px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'sm',
        ratio: 'aside-main',
        className: 'min-[640px]:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
      },
      {
        stackBelow: 'sm',
        ratio: 'rail-main',
        className: 'min-[640px]:grid-cols-[var(--cs-shell-sidebar-sm)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'sm',
        ratio: 'main-toc',
        className: 'min-[640px]:grid-cols-[minmax(0,1fr)_var(--cs-shell-toc)]',
      },
      { stackBelow: 'md', ratio: 'equal', className: 'min-[900px]:grid-cols-2' },
      {
        stackBelow: 'md',
        ratio: 'main-aside',
        className: 'min-[900px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'md',
        ratio: 'aside-main',
        className: 'min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
      },
      {
        stackBelow: 'md',
        ratio: 'rail-main',
        className: 'min-[900px]:grid-cols-[var(--cs-shell-sidebar-sm)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'md',
        ratio: 'main-toc',
        className: 'min-[900px]:grid-cols-[minmax(0,1fr)_var(--cs-shell-toc)]',
      },
      { stackBelow: 'lg', ratio: 'equal', className: 'min-[1024px]:grid-cols-2' },
      {
        stackBelow: 'lg',
        ratio: 'main-aside',
        className: 'min-[1024px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'lg',
        ratio: 'aside-main',
        className: 'min-[1024px]:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
      },
      {
        stackBelow: 'lg',
        ratio: 'rail-main',
        className: 'min-[1024px]:grid-cols-[var(--cs-shell-sidebar-sm)_minmax(0,1fr)]',
      },
      {
        stackBelow: 'lg',
        ratio: 'main-toc',
        className: 'min-[1024px]:grid-cols-[minmax(0,1fr)_var(--cs-shell-toc)]',
      },
    ],
    defaultVariants: {
      ratio: 'equal',
      stackBelow: 'md',
      sticky: 'none',
      gap: 'xl',
      align: 'start',
    },
  },
);

type SplitLayoutSlotVariantAxes = {
  pinned?: boolean;
  stackBelow?: SplitLayoutStackBelow;
};

/**
 * Column slot inside SplitLayout. Applies sticky positioning below the shell header only once the layout is side-by-side.
 */
export const splitLayoutSlotVariants: VariantFn<SplitLayoutSlotVariantAxes> = cva('min-w-0', {
  variants: {
    pinned: { true: '', false: '' },
    stackBelow: { sm: '', md: '', lg: '', none: '' },
  },
  compoundVariants: [
    {
      pinned: true,
      stackBelow: 'none',
      className: 'sticky top-[calc(var(--cs-shell-header-h)+var(--cs-space-24))] self-start',
    },
    {
      pinned: true,
      stackBelow: 'sm',
      className:
        'min-[640px]:sticky min-[640px]:top-[calc(var(--cs-shell-header-h)+var(--cs-space-24))] min-[640px]:self-start',
    },
    {
      pinned: true,
      stackBelow: 'md',
      className:
        'min-[900px]:sticky min-[900px]:top-[calc(var(--cs-shell-header-h)+var(--cs-space-24))] min-[900px]:self-start',
    },
    {
      pinned: true,
      stackBelow: 'lg',
      className:
        'min-[1024px]:sticky min-[1024px]:top-[calc(var(--cs-shell-header-h)+var(--cs-space-24))] min-[1024px]:self-start',
    },
  ],
  defaultVariants: { pinned: false, stackBelow: 'md' },
});
