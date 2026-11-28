import { cva, type VariantProps } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// Layout primitive: structure only. The root fills the space the parent gives it and clips to the parent's corner;
// it carries no surface, tone or radius of its own. The thumb is always border-strong. The edge-fade band is 24px.
export const scrollAreaVariants: (props?: ({ scrollbar?: "hover" | "always" | null | undefined } & ClassProp) | undefined) => string = cva('relative grid size-full min-h-0 min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[inherit] [--scroll-area-fade:var(--cs-space-24)] [--scroll-area-thumb:var(--cs-color-border-strong)]', {
  variants: {
    scrollbar: { hover: '', always: '' },
  },
  defaultVariants: { scrollbar: 'hover' },
});

/** Scrollbar thumb: the colour set on the root (see scrollAreaVariants). */
// Width: thin at rest (the base layer); while the pointer is over the area it widens to the platform width so the
// thumb is easier to grab (owner 2026-10-28, A). Both scrollbar modes.
const WIDEN = 'group-hover/scroll-area:[scrollbar-width:auto]';
const THUMB = '[scrollbar-color:var(--scroll-area-thumb)_transparent]';

export const scrollAreaViewportVariants: (props?: ({ scrollbar?: "hover" | "always" | null | undefined; orientation?: "both" | "horizontal" | "vertical" | null | undefined; fade?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  ['min-h-0 min-w-0 overscroll-contain scroll-auto rounded-[inherit] outline-none transition-[scrollbar-color] duration-quick ease-standard focus-visible:shadow-[var(--cs-focus-field),var(--cs-focus)]', WIDEN],
  {
    variants: {
      scrollbar: {
        hover: [
          '[scrollbar-color:transparent_transparent]',
          'group-hover/scroll-area:[scrollbar-color:var(--scroll-area-thumb)_transparent]',
          'focus-within:[scrollbar-color:var(--scroll-area-thumb)_transparent]',
          'data-[scrolling=true]:[scrollbar-color:var(--scroll-area-thumb)_transparent]',
        ],
        always: THUMB,
      },
      orientation: {
        vertical: 'overflow-x-hidden overflow-y-auto',
        horizontal: 'overflow-x-auto overflow-y-hidden',
        both: 'overflow-auto',
      },
      fade: { true: '', false: '' },
    },
    compoundVariants: [
      {
        fade: true,
        orientation: ['vertical', 'both'],
        className: [
          'data-[overflow-y-start=true]:data-[overflow-y-end=true]:[mask-image:linear-gradient(to_bottom,transparent,black_var(--scroll-area-fade),black_calc(100%-var(--scroll-area-fade)),transparent)]',
          'data-[overflow-y-start=true]:data-[overflow-y-end=false]:[mask-image:linear-gradient(to_bottom,transparent,black_var(--scroll-area-fade))]',
          'data-[overflow-y-start=false]:data-[overflow-y-end=true]:[mask-image:linear-gradient(to_bottom,black_calc(100%-var(--scroll-area-fade)),transparent)]',
        ],
      },
      {
        fade: true,
        orientation: 'horizontal',
        className: [
          'data-[overflow-x-start=true]:data-[overflow-x-end=true]:[mask-image:linear-gradient(to_right,transparent,black_var(--scroll-area-fade),black_calc(100%-var(--scroll-area-fade)),transparent)]',
          'data-[overflow-x-start=true]:data-[overflow-x-end=false]:[mask-image:linear-gradient(to_right,transparent,black_var(--scroll-area-fade))]',
          'data-[overflow-x-start=false]:data-[overflow-x-end=true]:[mask-image:linear-gradient(to_right,black_calc(100%-var(--scroll-area-fade)),transparent)]',
        ],
      },
    ],
    defaultVariants: { scrollbar: 'hover', orientation: 'vertical', fade: false },
  },
);

export const scrollAreaContentVariants: (props?: ({ orientation?: "both" | "horizontal" | "vertical" | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0', {
  variants: {
    orientation: { vertical: '', horizontal: 'w-max', both: 'w-max' },
  },
  defaultVariants: { orientation: 'vertical' },
});

export type ScrollAreaVariantProps = VariantProps<typeof scrollAreaVariants>;
