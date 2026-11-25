import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, type Radius, type Radius2, type Size2, type Tone, type Tone2, type Variant } from '../../lib/common-props.ts';

// Axes (FOUNDATION D8). Tabs are not floating, so there is no shadow axis.
// variant underline is component-specific: text tabs on a hairline, one 2px bar under the selected tab. subtle, soft and ghost are
// pill tabs; subtle is the soft pill plus a 1px inside edge in the tone. The selected tab takes ink (text) when tone is neutral,
// the status colour otherwise.

const TABS_VARIANTS = ['underline', 'subtle', 'soft', 'ghost'] as const;
export type TabsVariant = (typeof TABS_VARIANTS)[number];
/** Trigger heights: xs 24, sm 28, md 34 (tab-h, default), lg 40. There is no xl. */
export type TabsSize = Exclude<Size2, 'xl'>;

/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TabsLegacyTone = Exclude<Tone, Tone2>;
/** @deprecated 1.0 value, removed in phase 5. solid maps to soft, outline to ghost. */
export type TabsLegacyVariant = Exclude<Variant, TabsVariant>;
/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TabsLegacyRadius = Exclude<Radius, Radius2>;

/** accent (the 1.0 default) and agent are gone; both read as neutral, which is ink. */
export function resolveTabsTone(tone: Tone2 | TabsLegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

export function resolveTabsVariant(variant: TabsVariant | TabsLegacyVariant | undefined): TabsVariant | undefined {
  if (variant === 'solid') return 'soft';
  if (variant === 'outline') return 'ghost';
  return variant;
}

export function resolveTabsRadius(radius: Radius2 | TabsLegacyRadius | undefined): Radius2 | undefined {
  switch (radius) {
    case '2xs': return 'xs';
    case '2xl': return 'md';
    case '3xl': return 'lg';
    case '4xl': return 'xl';
    default: return radius;
  }
}

// The tone sets the --tone-* slots of the selected tab: bar (the underline and the sliding thumb), soft (pill fill), text and
// edge (the subtle pill's 1px inside edge: border when neutral). Neutral is ink: the bar is surface.inverse, the pill fill
// surface.muted, the text text.
export const tabsVariants = cva('flex flex-col', {
  variants: {
    tone: {
      neutral: '[--tone-bar:var(--cs-color-surface-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-text:var(--cs-color-text)] [--tone-edge:var(--cs-color-border)]',
      success: '[--tone-bar:var(--cs-color-success-solid)] [--tone-soft:var(--cs-color-success-wash)] [--tone-text:var(--cs-color-success-text)] [--tone-edge:var(--cs-color-success-edge)]',
      warning: '[--tone-bar:var(--cs-color-warning-solid)] [--tone-soft:var(--cs-color-warning-wash)] [--tone-text:var(--cs-color-warning-text)] [--tone-edge:var(--cs-color-warning-edge)]',
      danger: '[--tone-bar:var(--cs-color-danger-solid)] [--tone-soft:var(--cs-color-danger-wash)] [--tone-text:var(--cs-color-danger-text)] [--tone-edge:var(--cs-color-danger-edge)]',
      info: '[--tone-bar:var(--cs-color-info-solid)] [--tone-soft:var(--cs-color-info-wash)] [--tone-text:var(--cs-color-info-text)] [--tone-edge:var(--cs-color-info-edge)]',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

// relative: the sliding thumb is drawn in the list, under the triggers. group/tabs-list: the moving state (data-moving).
export const tabsListVariants = cva('relative group/tabs-list flex', {
  variants: {
    variant: {
      underline: 'border-b border-border-subtle',
      subtle: '',
      soft: '',
      ghost: '',
    },
    // Space between triggers (D8 gap axis). auto: 20 on underline, 4 between pills.
    gap: gap2Class,
  },
  compoundVariants: [
    { gap: 'auto', variant: 'underline', className: 'gap-20' },
    { gap: 'auto', variant: ['subtle', 'soft', 'ghost'], className: 'gap-4' },
  ],
  defaultVariants: { variant: 'underline', gap: 'auto' },
});

export const tabsTriggerVariants = cva(
  [
    'group relative inline-flex items-center gap-4 whitespace-nowrap font-ui text-text-tertiary',
    'transition-control outline-none hover:text-text focus-visible:shadow-focus',
    // Disabled is colour and the tone drops: the stacked disabled + active rule (0,3,0) beats the active text, and the bar greys out.
    'data-[state=active]:text-text disabled:pointer-events-none disabled:text-text-disabled disabled:data-[state=active]:text-text-disabled',
  ],
  {
    variants: {
      // While the list slides its thumb (data-moving), a pill's selected fill is hidden at once (the thumb paints it) and
      // the pills do not transition. A disabled selected pill takes the disabled fill.
      variant: {
        underline: '',
        // The edge is an inset ring on the selected pill; while the list moves, the thumb paints the pill and its edge.
        subtle: 'px-12 hover:bg-fill-hover data-[state=active]:bg-(--tone-soft) data-[state=active]:text-(--tone-text) data-[state=active]:inset-ring data-[state=active]:inset-ring-(color:--tone-edge) disabled:data-[state=active]:bg-surface-muted group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:data-[state=active]:not-disabled:bg-transparent group-data-[moving]/tabs-list:data-[state=active]:not-disabled:inset-ring-transparent',
        soft: 'px-12 hover:bg-fill-hover data-[state=active]:bg-(--tone-soft) data-[state=active]:text-(--tone-text) disabled:data-[state=active]:bg-surface-muted group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:data-[state=active]:not-disabled:bg-transparent',
        ghost: 'px-12 hover:bg-fill-hover data-[state=active]:text-(--tone-text)',
      },
      size: {
        xs: 'h-control-sm text-small font-medium',
        sm: 'h-control-md text-small font-medium',
        md: 'h-tab-h text-body font-medium',
        lg: 'h-control-xl text-body font-medium',
      },
      // The pill corner. Underline tabs draw none: the list passes 'none' for them.
      radius: radius2Class,
    },
    defaultVariants: { variant: 'underline', size: 'md', radius: 'sm' },
  },
);

/** The count after the label: a small fill-pressed pill (full radius, 6px inline padding), so it reads as a count, not
 *  part of the name. Tertiary numerals; text.disabled when the tab is disabled. */
export const tabsCountVariants = cva('inline-flex items-center rounded-full bg-fill-pressed px-6 text-caption tabular-nums text-text-secondary group-disabled:text-text-disabled');

/** The 2px bar under each underline tab, on the list hairline. The selected tab shows it; hovering an unselected tab shows
 *  it in border.strong as a hint that it is clickable. While the list slides its thumb, no bar of its own is shown, so the
 *  thumb is the only bar. */
export const tabsIndicatorVariants = cva(
  'absolute inset-x-0 -bottom-px h-2 rounded-xs bg-(--tone-bar) opacity-0 transition-[opacity,background-color] duration-base ease-out group-data-[state=active]:opacity-100 group-data-[state=inactive]:group-hover:bg-border-strong group-data-[state=inactive]:group-hover:opacity-100 group-disabled:bg-text-disabled group-data-[moving]/tabs-list:transition-none group-data-[moving]/tabs-list:group-data-[state=active]:opacity-0',
  {
    variants: { variant: { underline: '', subtle: 'hidden', soft: 'hidden', ghost: 'hidden' } },
    defaultVariants: { variant: 'underline' },
  },
);

/**
 * The sliding thumb of the list: the bar of an underline list, or the fill of a selected pill, drawn once under the
 * triggers at the selected tab's box (--thumb-* from useIndicator). Invisible at rest, where the tab draws its own look.
 * While the list has data-moving it is opaque and slides; after the move it stays opaque until the tab's own look is back
 * (the opacity delay), so nothing flickers. A disabled selected tab takes the disabled look.
 */
export const tabsThumbVariants = cva(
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
        underline: '-bottom-px left-0 h-2 w-(--thumb-w) translate-x-(--thumb-x) rounded-xs bg-(--tone-bar) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-text-disabled',
        subtle: '',
        soft: '',
      },
    },
    compoundVariants: [
      { look: 'subtle', className: 'top-0 left-0 h-(--thumb-h) w-(--thumb-w) translate-x-(--thumb-x) translate-y-(--thumb-y) rounded-(--thumb-r) bg-(--tone-soft) inset-ring inset-ring-(color:--tone-edge) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-surface-muted group-has-[[role=tab][data-state=active]:disabled]/tabs-list:shadow-none' },
      { look: 'soft', className: 'top-0 left-0 h-(--thumb-h) w-(--thumb-w) translate-x-(--thumb-x) translate-y-(--thumb-y) rounded-(--thumb-r) bg-(--tone-soft) group-has-[[role=tab][data-state=active]:disabled]/tabs-list:bg-surface-muted group-has-[[role=tab][data-state=active]:disabled]/tabs-list:shadow-none' },
    ],
  },
);
