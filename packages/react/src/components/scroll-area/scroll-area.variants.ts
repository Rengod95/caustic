import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0 (FOUNDATION 깊이, 색, D8). The area is a flat container: it has no elevation (shadow is accepted and
// ignored), so its surface is a fill or an edge. Common props on the root:
//   tone     the scrollbar thumb: neutral = border-strong; a status tone = its mark colour. Also the wash and edge colour.
//   variant  solid   bg-surface (a flat panel fill)
//            subtle  soft plus a 1px inside edge (subtleEdgeClass: tone edge, neutral border)
//            soft    tone wash (neutral: surface-muted)
//            outline the 1px inside edge alone
//            ghost   no surface (default): the parent shows through
//   radius   the root corner. Unset (null) inherits the parent radius (rounded-[inherit]); a value sets that radius token.
//   size     deprecated: steps only the edge-fade band (xs 12, sm 16, md 24 = default, lg 32). Not a control size.
export const scrollAreaVariants = cva('relative grid size-full min-h-0 min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[inherit]', {
  variants: {
    scrollbar: { hover: '', always: '' },
    tone: {
      neutral: '[--scroll-area-thumb:var(--cs-color-border-strong)]',
      success: '[--scroll-area-thumb:var(--cs-color-success)]',
      warning: '[--scroll-area-thumb:var(--cs-color-warning)]',
      danger: '[--scroll-area-thumb:var(--cs-color-danger)]',
      info: '[--scroll-area-thumb:var(--cs-color-info)]',
    },
    variant: { solid: 'bg-surface', subtle: '', soft: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    size: {
      xs: '[--scroll-area-fade:var(--cs-space-12)]', sm: '[--scroll-area-fade:var(--cs-space-16)]',
      md: '[--scroll-area-fade:var(--cs-space-24)]', lg: '[--scroll-area-fade:var(--cs-space-32)]',
    },
  },
  compoundVariants: [
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
    { variant: 'outline', tone: 'neutral', className: subtleEdgeClass.neutral },
    { variant: 'outline', tone: 'success', className: subtleEdgeClass.success },
    { variant: 'outline', tone: 'warning', className: subtleEdgeClass.warning },
    { variant: 'outline', tone: 'danger', className: subtleEdgeClass.danger },
    { variant: 'outline', tone: 'info', className: subtleEdgeClass.info },
  ],
  defaultVariants: { scrollbar: 'hover', tone: 'neutral', variant: 'ghost', size: 'md' },
});

/** Scrollbar thumb: the tone colour set on the root (see scrollAreaVariants). */
// Width: thin at rest (the base layer); while the pointer is over the area it widens to the platform width so the
// thumb is easier to grab (owner 2026-10-28, A). Both scrollbar modes.
const WIDEN = 'group-hover/scroll-area:[scrollbar-width:auto]';
const THUMB = '[scrollbar-color:var(--scroll-area-thumb)_transparent]';

export const scrollAreaViewportVariants = cva(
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

export const scrollAreaContentVariants = cva('min-w-0', {
  variants: {
    orientation: { vertical: '', horizontal: 'w-max', both: 'w-max' },
  },
  defaultVariants: { orientation: 'vertical' },
});

export type ScrollAreaVariantProps = VariantProps<typeof scrollAreaVariants>;
