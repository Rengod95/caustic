import { cva } from 'class-variance-authority';
import { blockRadiusClass, shadowClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/**
 * Floating thick-glass panel. The glass utility gives its days' focus gap the panel material, not surface.base.
 * Common props (lib/common-props.ts); each axis' default is the own look and adds no class:
 *   variant  the panel: solid = thick glass (own); soft = the muted fill; outline = no fill and a 1px border;
 *            ghost = no panel (inline in a host surface).
 *   radius / shadow the panel (md, elevation lg). The glass shadow sets the material's shadow with the box shadow beside it.
 *            size: the day cells, xs 28, sm 32, md 36 (own), lg 40.
 */
export const calendarVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('relative grid w-calendar max-w-full gap-8 p-12 text-text', {
  variants: {
    // The own look is the thick glass; every other variant is a plain opaque fill (no glass, so no ordering fight
    // between the glass utility and the fill or edge utilities). Ghost has neither a fill nor an edge.
    variant: {
      solid: 'glass glass-thick',
      soft: 'bg-surface-muted',
      outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      ghost: 'bg-transparent shadow-none',
    },
    radius: blockRadiusClass,
    shadow: {
      none: `${shadowClass.none} [--cs-shadow:none]`,
      sm: `glass-shadow-sm ${shadowClass.sm}`,
      md: `glass-shadow-md ${shadowClass.md}`,
      lg: `glass-shadow-lg ${shadowClass.lg}`,
    },
  },
  defaultVariants: { variant: 'solid', radius: 'md', shadow: 'lg' },
});

export const calendarHeaderVariants: (props?: ClassProp | undefined) => string = cva('flex items-center justify-between px-2');

/** The title is a button that opens the month/year picker: the month title plus a small chevron, neutral.hover on hover. */
export const calendarTitleVariants: (props?: ClassProp | undefined) => string = cva(
  'group inline-flex h-control-sm items-center gap-4 rounded-sm px-6 text-body font-medium text-text outline-none transition-control hover:bg-fill-hover focus-visible:focus-ring data-[state=open]:bg-fill-hover',
);

/** No column gap: the range span is one continuous box per week. The rows keep a 2px gap. */
export const calendarGridVariants: (props?: ClassProp | undefined) => string = cva('grid grid-cols-7 gap-x-0 gap-y-2 text-center');

export const calendarWeekdayVariants: (props?: ClassProp | undefined) => string = cva('grid h-control-sm place-items-center text-caption font-medium text-text-tertiary');

/**
 * A day cell. Selected endpoints fill with the ink solid (surface-inverse with text-inverse, hover included); the days
 * between invert (selected utility: ink fill, paper text, no edge; hover selection.fill-hover). The span (endpoints and
 * the days between) is one continuous box per week: cells touch (no column gap) and the corners round only at a
 * segment's start and end (week, month or range edge). Today is a grey fill (neutral.track, hover neutral.selected)
 * while it is not selected or in range; the dot is gone.
 * Focus is the focus-ring utility, raised above the neighbours, so its gap follows the panel or, on an in-range day, the
 * ink fill (--cs-focus-offset).
 */
export const calendarDayVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group relative rounded-sm tabular-nums text-text outline-none transition-control',
    'not-data-[today]:hover:bg-fill-hover focus-visible:z-10 focus-visible:focus-ring',
    'data-[today]:not-data-[selected]:not-data-[in-range]:bg-fill-pressed data-[today]:not-data-[selected]:not-data-[in-range]:hover:bg-fill-selected',
    'data-[in-range]:not-disabled:selected data-[in-range]:hover:bg-surface-inverse',
    // The selected endpoints: the ink solid, hover included.
    'data-[selected]:bg-surface-inverse data-[selected]:text-text-inverse data-[selected]:hover:bg-surface-inverse',
    'data-[span]:not-data-[segment-start]:rounded-l-none data-[span]:not-data-[segment-end]:rounded-r-none',
    'data-[selected]:font-semibold',
    'disabled:pointer-events-none disabled:text-text-disabled',
  ],
  {
    variants: {
      size: { xs: 'h-control-md text-small font-medium', sm: 'h-control-lg text-small font-medium', md: 'h-calendar-day text-body', lg: 'h-control-xl text-body font-medium' },
    },
    defaultVariants: { size: 'md' },
  },
);

/** Shortcut row: hairline on top, 12px above the chips = the panel's 12px below them. */
export const calendarFooterVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap gap-6 border-t border-border-subtle pt-12');

/** Month/year picker (inside a Popover size xs): two scrolling columns side by side. */
export const calendarPickerVariants: (props?: ClassProp | undefined) => string = cva('grid grid-cols-2 gap-4');

/** One column: a listbox that scrolls (max 220px); 4px padding keeps the option focus ring inside the scroll clip. */
export const calendarPickerColumnVariants: (props?: ClassProp | undefined) => string = cva('relative grid max-h-listbox-max content-start gap-2 overflow-y-auto overscroll-contain p-4 outline-none');

/** A month or year row: 32px, md radius, neutral.hover on hover; the shown month and year use the selected utility. */
export const calendarPickerOptionVariants: (props?: ClassProp | undefined) => string = cva(
  'flex h-control-lg shrink-0 cursor-default select-none items-center rounded-sm px-10 text-body tabular-nums text-text outline-none transition-control hover:bg-fill-hover focus-visible:focus-ring data-[selected]:selected data-[selected]:hover:bg-surface-inverse',
);
