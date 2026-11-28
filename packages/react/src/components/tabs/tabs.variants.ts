import { cva } from 'class-variance-authority';
import { gapClass, radiusClass, type Size, type Gap, type Radius } from '../../lib/common-props.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

// Axes (FOUNDATION D8). Tabs are not floating, so they take no elevation.
// variant underline is component-specific: text tabs on a hairline, one 2px bar under the selected tab. subtle, soft and ghost are
// pill tabs; subtle is the soft pill plus a 1px inside edge. The selected tab takes ink (text).

const TABS_VARIANTS = ['underline', 'subtle', 'soft', 'ghost'] as const;
export type TabsVariant = (typeof TABS_VARIANTS)[number];
/** Trigger heights: sm 28, md 34 (tab-h, default), lg 40. There is no xs or xl. */
export type TabsSize = Extract<Size, 'sm' | 'md' | 'lg'>;

// The root sets the --tab-* slots of the selected tab: bar (the underline and the sliding thumb), soft (pill fill), text and
// edge (the subtle pill's 1px inside edge). Ink only: the bar is surface.inverse, the pill fill surface.muted, the text text,
// the edge border. Tabs carry no status colour.
export const tabsRootClass =
  'flex flex-col [--tab-bar:var(--cs-color-surface-inverse)] [--tab-soft:var(--cs-color-surface-muted)] [--tab-text:var(--cs-color-text)] [--tab-edge:var(--cs-color-border)]';

type TabsListVariantAxes = { variant?: 'subtle' | 'soft' | 'ghost' | 'underline'; gap?: Gap };

// relative: the sliding thumb is drawn in the list, under the triggers. group/tabs-list: the moving state (data-moving).
export const tabsListVariants: VariantFn<TabsListVariantAxes> = cva(
  'relative group/tabs-list flex',
  {
    variants: {
      variant: {
        // The track line is a half-pixel hairline: one device pixel on a 2x screen, so it reads thinner than the 2px bar.
        underline: 'border-b-[0.5px] border-border-subtle',
        subtle: '',
        soft: '',
        ghost: '',
      },
      // Space between triggers (D8 gap axis). auto: 20 on underline, 4 between pills.
      gap: gapClass,
    },
    compoundVariants: [
      { gap: 'auto', variant: 'underline', className: 'gap-20' },
      { gap: 'auto', variant: ['subtle', 'soft', 'ghost'], className: 'gap-4' },
    ],
    defaultVariants: { variant: 'underline', gap: 'auto' },
  },
);

type TabsTriggerVariantAxes = {
  variant?: 'subtle' | 'soft' | 'ghost' | 'underline';
  size?: 'sm' | 'md' | 'lg';
  radius?: Radius;
};

export const tabsTriggerVariants: VariantFn<TabsTriggerVariantAxes> = cva(
  [
    'group relative inline-flex items-center gap-4 whitespace-nowrap font-ui text-text-tertiary',
    'transition-control outline-none hover:text-text focus-visible:shadow-focus',
    // Disabled is colour and the ink drops: the stacked disabled + active rule (0,3,0) beats the active text, and the bar greys out.
    'data-[state=active]:text-text disabled:pointer-events-none disabled:text-text-disabled disabled:data-[state=active]:text-text-disabled',
  ],
  {
    variants: {
      // While the list slides its thumb (data-moving), a pill's selected fill is hidden at once (the thumb paints it) and
      // the pills do not transition. A disabled selected pill takes the disabled fill.
      variant: {
        underline: '',
        // The edge is an inset ring on the selected pill; while the list moves, the thumb paints the pill and its edge.
        subtle:
          'px-12 hover:bg-fill-hover data-[state=active]:bg-(--tab-soft) data-[state=active]:text-(--tab-text) data-[state=active]:inset-ring data-[state=active]:inset-ring-(color:--tab-edge) disabled:data-[state=active]:bg-surface-muted group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:data-[state=active]:not-disabled:bg-transparent group-data-[moving]/tabs-list:data-[state=active]:not-disabled:inset-ring-transparent',
        soft: 'px-12 hover:bg-fill-hover data-[state=active]:bg-(--tab-soft) data-[state=active]:text-(--tab-text) disabled:data-[state=active]:bg-surface-muted group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:data-[state=active]:not-disabled:bg-transparent',
        ghost: 'px-12 hover:bg-fill-hover data-[state=active]:text-(--tab-text)',
      },
      size: {
        sm: 'h-control-md text-small font-medium',
        md: 'h-tab-h text-body font-medium',
        lg: 'h-control-xl text-body font-medium',
      },
      // The pill corner. Underline tabs draw none: the list passes 'none' for them.
      radius: radiusClass,
    },
    defaultVariants: { variant: 'underline', size: 'md', radius: 'sm' },
  },
);

/** The count after the label: a small fill-pressed pill (full radius, 6px inline padding), so it reads as a count, not
 *  part of the name. Tertiary numerals; text.disabled when the tab is disabled. */
export const tabsCountVariants: StaticVariantFn = cva(
  'inline-flex items-center rounded-full bg-fill-pressed px-6 text-caption tabular-nums text-text-secondary group-disabled:text-text-disabled',
);

type TabsIndicatorVariantAxes = { variant?: 'subtle' | 'soft' | 'ghost' | 'underline' };

/** The 2px bar under each underline tab, on the list hairline. The selected tab shows it; hovering an unselected tab shows
 *  it in border.strong as a hint that it is clickable. While the list slides its thumb, no bar of its own is shown, so the
 *  thumb is the only bar. */
export const tabsIndicatorVariants: VariantFn<TabsIndicatorVariantAxes> = cva(
  'absolute inset-x-0 -bottom-[0.5px] h-2 rounded-xs bg-(--tab-bar) opacity-0 transition-[opacity,background-color] duration-base ease-out group-data-[state=active]:opacity-100 group-data-[state=inactive]:group-hover:bg-border-strong group-data-[state=inactive]:group-hover:opacity-100 group-disabled:bg-text-disabled group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:group-data-[state=active]:opacity-0',
  {
    variants: { variant: { underline: '', subtle: 'hidden', soft: 'hidden', ghost: 'hidden' } },
    defaultVariants: { variant: 'underline' },
  },
);

type TabsThumbVariantAxes = { look?: 'underline' | 'subtle' | 'soft' };

/**
 * The sliding thumb of the list: the bar of an underline list, or the fill of a selected pill, drawn once under the
 * triggers at the selected tab's box (--thumb-* from useIndicator). Invisible at rest, where the tab draws its own look.
 * While the list has data-moving it is opaque and slides; after the move it stays opaque until the tab's own look is back
 * (the opacity delay), so nothing flickers. A disabled selected tab takes the disabled look.
 */
export const tabsThumbVariants: VariantFn<TabsThumbVariantAxes> = cva(
  [
    'pointer-events-none absolute opacity-0',
    '[transition-property:translate,width,height,opacity] ease-snappy',
    '[transition-duration:var(--cs-duration-snappy),var(--cs-duration-snappy),var(--cs-duration-snappy),var(--cs-duration-instant)]',
    '[transition-delay:var(--cs-duration-instant),var(--cs-duration-instant),var(--cs-duration-instant),var(--cs-duration-quick)]',
    'group-data-[moving]/tabs-list:opacity-100 group-data-[moving]/tabs-list:[transition-delay:var(--cs-duration-instant)]',
  ],
  {
    variants: {
      look: {
        underline:
          '-bottom-[0.5px] left-0 h-2 w-(--thumb-w) translate-x-(--thumb-x) rounded-xs bg-(--tab-bar) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-text-disabled',
        subtle: '',
        soft: '',
      },
    },
    compoundVariants: [
      {
        look: 'subtle',
        className:
          'top-0 left-0 h-(--thumb-h) w-(--thumb-w) translate-x-(--thumb-x) translate-y-(--thumb-y) rounded-(--thumb-r) bg-(--tab-soft) inset-ring inset-ring-(color:--tab-edge) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-surface-muted group-has-[[role=tab][data-state=active]:disabled]/tabs-list:shadow-none',
      },
      {
        look: 'soft',
        className:
          'top-0 left-0 h-(--thumb-h) w-(--thumb-w) translate-x-(--thumb-x) translate-y-(--thumb-y) rounded-(--thumb-r) bg-(--tab-soft) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-surface-muted group-has-[[role=tab][data-state=active]:disabled]/tabs-list:shadow-none',
      },
    ],
  },
);
