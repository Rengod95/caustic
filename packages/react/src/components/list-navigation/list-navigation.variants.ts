import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, subtleEdgeClass, type BlockRadius2, type Tone2 } from '../../lib/common-props.ts';
import { optionRowSize } from '../menu/menu.variants.ts';

// Foundation 2.0 (D8). Rows take the option row scale (optionRowSize, shared with Menu and Select): xs 32 · sm 36 · md 40 ·
// lg 44. The landmark publishes the row's inline padding, gap and icon width per size (--nav-pad, --nav-gap, --nav-icon), so
// a nested list indents to the parent label and its guide sits under the parent icon at every size.

/** @deprecated 1.0 tones with no 2.0 name, read as ink (neutral). Removed in phase 5. */
export type ListNavigationLegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 radius names, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl; a full pill reads as xl). Removed in phase 5. */
export type ListNavigationLegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';

export function toListNavigationTone(tone: Tone2 | ListNavigationLegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toListNavigationRadius(radius: BlockRadius2 | ListNavigationLegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

/**
 * The landmark. kind names what the column holds and sets the row metrics of its parts (read from context): navigation
 * (sidebar pages, the default), pages (a project's canvas pages, was page-list) or sessions (agent sessions, was
 * session-list). size sets the row scale and publishes the item icon width and inline padding (--nav-icon, --nav-pad,
 * --nav-gap), which place the nesting guides.
 */
export const listNavigationVariants = cva('grid w-full gap-2', {
  variants: {
    kind: { navigation: '', pages: '', sessions: '' },
    size: {
      xs: '[--nav-icon:var(--cs-icon-sm)] [--nav-pad:calc(var(--spacing)*8)] [--nav-gap:calc(var(--spacing)*8)]',
      sm: '[--nav-icon:var(--cs-icon-md)] [--nav-pad:calc(var(--spacing)*10)] [--nav-gap:calc(var(--spacing)*8)]',
      md: '[--nav-icon:var(--cs-icon-md)] [--nav-pad:calc(var(--spacing)*12)] [--nav-gap:calc(var(--spacing)*10)]',
      lg: '[--nav-icon:var(--cs-icon-lg)] [--nav-pad:calc(var(--spacing)*12)] [--nav-gap:calc(var(--spacing)*10)]',
    },
  },
  defaultVariants: { kind: 'navigation', size: 'md' },
});

/** Radius of the landmark (BlockRadius2); unset = none: the items sit on the sidebar. */
export const listNavigationFrameVariants = cva('', {
  variants: { radius: radius2Class },
  defaultVariants: { radius: 'none' },
});

/**
 * Section heading. navigation and sessions: it starts 2px before the rows' icons and ends on the row's end padding, so the
 * rows read as sitting one step inside the heading (owner 2026-10-28). pages (was page-list): the small "Pages" title row,
 * 11px / 600 tertiary, no padding, the add button at the end with an 8px gap.
 */
export const listNavigationHeading = cva('flex items-center justify-between', {
  variants: {
    kind: {
      navigation: 'pb-4 pt-12 ps-[calc(var(--nav-pad)-2px)] pe-[var(--nav-pad)] font-ui text-caption font-medium uppercase text-text-tertiary',
      pages: 'gap-8 text-caption font-semibold text-text-tertiary',
      sessions: 'pb-4 pt-12 ps-[calc(var(--nav-pad)-2px)] pe-[var(--nav-pad)] font-ui text-caption font-medium uppercase text-text-tertiary',
    },
  },
  defaultVariants: { kind: 'navigation' },
});

/**
 * The heading action wrapper. The IconButton xs box is 24 around a 14 glyph, so with the box on the row's end padding the
 * glyph would sit 5px inside the counts and chevrons (owner 2026-10-28). The wrapper pulls the box out by that 5px,
 * (control-sm − icon-sm) / 2, so the glyph's end edge lands on the item column; the hit area is unchanged.
 * pages keeps page-list's header: the button box ends on the column edge.
 */
export const listNavigationHeadingAction = cva('flex items-center', {
  variants: {
    kind: {
      navigation: '-me-[calc((var(--cs-control-sm)-var(--cs-icon-sm))/2)]',
      pages: '',
      sessions: '-me-[calc((var(--cs-control-sm)-var(--cs-icon-sm))/2)]',
    },
  },
  defaultVariants: { kind: 'navigation' },
});

/** A run of items. gap sets the space between them; auto keeps today's spacing per kind (2px; sessions 1px). */
export const listNavigationGroup = cva('m-0 grid list-none p-0', {
  variants: {
    kind: { navigation: '', pages: '', sessions: '' },
    gap: gap2Class,
  },
  compoundVariants: [
    { gap: 'auto', kind: ['navigation', 'pages'], className: 'gap-2' },
    { gap: 'auto', kind: 'sessions', className: 'gap-px' },
  ],
  defaultVariants: { kind: 'navigation', gap: 'auto' },
});

/**
 * One link. The row scale (optionRowSize) gives its height, inline padding and gap; kind sets the corner and the colour.
 * The current page is the segment thumb (surface-raised with a 1px border edge, as the selected segment of a segmented
 * control). Under the pointer the thumb keeps its face and takes the fill-hover overlay; focus keeps the edge.
 */
export const listNavigationLink = cva(
  [
    'group flex w-full cursor-pointer items-center text-start font-ui no-underline outline-none ease-out',
    'hover:bg-fill-hover',
    'aria-[current=page]:bg-surface-raised aria-[current=page]:font-medium aria-[current=page]:text-text',
    'aria-[current=page]:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
    'aria-[current=page]:hover:bg-surface-raised aria-[current=page]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'focus-visible:shadow-focus aria-[current=page]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
  ],
  {
    variants: {
      kind: {
        navigation: 'rounded-md text-text-secondary hover:text-text transition-control [&_svg]:shrink-0',
        pages: 'rounded-sm text-text transition-control',
        sessions: 'rounded-md text-text transition-control',
      },
      size: optionRowSize,
    },
    compoundVariants: [
      { kind: 'navigation', size: 'xs', className: 'text-small font-medium' },
      { kind: 'navigation', size: 'sm', className: 'text-body' },
      { kind: 'navigation', size: 'md', className: 'text-body' },
      { kind: 'navigation', size: 'lg', className: 'text-body font-medium' },
      { kind: 'pages', size: 'xs', className: 'text-caption' },
      { kind: 'pages', size: 'sm', className: 'text-small font-medium' },
      { kind: 'pages', size: 'md', className: 'text-body' },
      { kind: 'pages', size: 'lg', className: 'text-body' },
      { kind: 'sessions', size: 'xs', className: 'text-caption' },
      { kind: 'sessions', size: 'sm', className: 'text-body' },
      { kind: 'sessions', size: 'md', className: 'text-body' },
      { kind: 'sessions', size: 'lg', className: 'text-body' },
    ],
    defaultVariants: { kind: 'navigation', size: 'md' },
  },
);

/** Leading glyph: 14 (xs), 16 (sm, md), 20 (lg) in the row colour. pages: the 14px file icon in text-tertiary at every size. */
export const listNavigationIcon = cva('inline-grid shrink-0 place-items-center [&_svg]:size-full', {
  variants: {
    kind: { navigation: '', pages: 'size-icon-sm text-text-tertiary', sessions: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { kind: ['navigation', 'sessions'], size: 'xs', className: 'size-icon-sm' },
    { kind: ['navigation', 'sessions'], size: ['sm', 'md'], className: 'size-icon-md' },
    { kind: ['navigation', 'sessions'], size: 'lg', className: 'size-icon-lg' },
  ],
  defaultVariants: { kind: 'navigation', size: 'md' },
});

/** Any leading node (an avatar, a custom mark): centred, never shrinks, sized by its content. */
export const listNavigationLeading = cva('inline-grid shrink-0 place-items-center');

/** Item text; fills the row so the meta and count sit at the end. The running session reads first (medium, proposal C). */
export const listNavigationLabel = cva('min-w-0 flex-1 truncate', {
  variants: { status: { running: 'font-medium', review: '', failed: '', done: '' } },
});

/** Meta: trailing time or status word (session "now", "2h"), caption tertiary. */
export const listNavigationMeta = cva('shrink-0 text-caption text-text-tertiary');

/** Status column (was session-list): a 16px box; colour carries the status (the small dot is a graphic mark, the tone solid). */
export const listNavigationStatus = cva('grid size-icon-md shrink-0 place-items-center', {
  variants: {
    status: { running: 'text-text-tertiary', review: 'text-info', failed: 'text-danger', done: 'text-text-tertiary' },
  },
});

/** The spectrum orb exists only while the agent works on the row (status running, P2). */
export const listNavigationOrb = cva('', { variants: { status: { running: 'orb orb-sm', review: '', failed: '', done: '' } } });

export const listNavigationDot = cva('size-radio-dot rounded-full bg-current');

/** Done check: icon-sm with a heavier stroke (2.5, owner 2026-10-28) so it holds its own next to the dots and the orb. */
export const listNavigationCheck = cva('size-icon-sm animate-pop stroke-[2.5]');

/**
 * The count. A hot count is a pill whose emphasis is the variant and whose colour is the tone (D8 2-1): solid = the tone
 * solid face with the on text (neutral: surface-inverse with text-inverse, ink); subtle = the soft face with a 1px inside
 * edge; soft = the wash face with the tone text; outline = a 1px tone edge; ghost = the tone text alone.
 * A plain count is text-tertiary in every tone.
 * pages (was page-list, owner 2026-10-28 B): the frame count is caption tertiary and shows only on the current page, under the
 * pointer and while the row has keyboard focus; on devices without hover it stays visible. Hidden by opacity, so it stays
 * in the row's accessible name.
 */
export const listNavigationCount = cva('ms-auto shrink-0 font-ui', {
  variants: {
    hot: { true: 'grid h-control-compact-xs min-w-control-compact-xs place-items-center rounded-full px-6 font-semibold', false: '' },
    kind: {
      navigation: 'text-caption tabular-nums',
      pages: 'text-caption',
      sessions: 'text-caption tabular-nums',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
  },
  compoundVariants: [
    { hot: false, kind: ['navigation', 'sessions'], className: 'text-text-tertiary' },
    {
      hot: false, kind: 'pages',
      className: [
        'font-normal text-text-tertiary opacity-0 transition-control',
        'group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100 [@media(hover:none)]:opacity-100',
      ],
    },
    // neutral (ink)
    { hot: true, variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
    { hot: true, variant: 'subtle', tone: 'neutral', className: ['bg-surface-muted text-text', subtleEdgeClass.neutral] },
    { hot: true, variant: 'soft', tone: 'neutral', className: 'bg-surface-muted text-text' },
    { hot: true, variant: 'outline', tone: 'neutral', className: ['text-text-secondary', subtleEdgeClass.neutral] },
    { hot: true, variant: 'ghost', tone: 'neutral', className: 'text-text-secondary' },
    // solid × tone
    { hot: true, variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { hot: true, variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { hot: true, variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { hot: true, variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    // subtle × tone
    { hot: true, variant: 'subtle', tone: 'success', className: ['bg-success-wash text-success-text', subtleEdgeClass.success] },
    { hot: true, variant: 'subtle', tone: 'warning', className: ['bg-warning-wash text-warning-text', subtleEdgeClass.warning] },
    { hot: true, variant: 'subtle', tone: 'danger', className: ['bg-danger-wash text-danger-text', subtleEdgeClass.danger] },
    { hot: true, variant: 'subtle', tone: 'info', className: ['bg-info-wash text-info-text', subtleEdgeClass.info] },
    // soft × tone
    { hot: true, variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
    { hot: true, variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { hot: true, variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { hot: true, variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
    // outline × tone
    { hot: true, variant: 'outline', tone: 'success', className: ['text-success-text', subtleEdgeClass.success] },
    { hot: true, variant: 'outline', tone: 'warning', className: ['text-warning-text', subtleEdgeClass.warning] },
    { hot: true, variant: 'outline', tone: 'danger', className: ['text-danger-text', subtleEdgeClass.danger] },
    { hot: true, variant: 'outline', tone: 'info', className: ['text-info-text', subtleEdgeClass.info] },
    // ghost × tone
    { hot: true, variant: 'ghost', tone: 'success', className: 'text-success-text' },
    { hot: true, variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
    { hot: true, variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
    { hot: true, variant: 'ghost', tone: 'info', className: 'text-info-text' },
  ],
  defaultVariants: { hot: false, kind: 'navigation', tone: 'neutral', variant: 'solid' },
});

export const listNavigationChevron = cva('ms-auto size-icon-sm shrink-0 text-text-tertiary transition-[rotate] duration-base ease-out data-[expanded=true]:rotate-90');

/**
 * A nested list. Up to three levels (owner 2026-10-28): depth 2 under a top-level item, depth 3 under a sub-item. Each draws
 * a 1px guide down its whole height in text-secondary. Depth 2 starts one tree indent before the parent label (the row's
 * padding + gap + icon, less the tree indent), so its rows' text lands under the parent label; its guide sits under the
 * centre of the parent icon. Depth 3 rows start one tree indent further, and its guide 4px before them.
 */
export const listNavigationSub = cva(
  'relative mx-0 mb-0 mt-2 grid list-none gap-2 py-0 pe-0 before:pointer-events-none before:absolute before:inset-y-0 before:w-px before:bg-text-secondary',
  {
    variants: {
      depth: {
        2: 'ps-[calc(var(--nav-pad)+var(--nav-gap)+var(--nav-icon,var(--cs-icon-md))-var(--cs-size-tree-indent))] before:start-[calc(var(--nav-pad)+var(--nav-icon,var(--cs-icon-md))/2-0.5px)]',
        3: 'ps-tree-indent before:start-[calc(var(--cs-size-tree-indent)-var(--spacing)-0.5px)]',
      },
    },
    defaultVariants: { depth: 2 },
  },
);

/**
 * A nested link keeps its own scale (24 · 28 · 30 · 32, not the option row scale): text-secondary, the same current thumb
 * and fill-hover as a top-level link. The row begins at its list's start padding, right of the guides.
 */
export const listNavigationSubLink = cva(
  [
    'flex w-full cursor-pointer items-center gap-10 rounded-md pe-10 text-start font-ui text-text-secondary no-underline outline-none',
    'transition-control',
    'hover:bg-fill-hover hover:text-text',
    'aria-[current=page]:bg-surface-raised aria-[current=page]:font-medium aria-[current=page]:text-text',
    'aria-[current=page]:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
    'aria-[current=page]:hover:bg-surface-raised aria-[current=page]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'focus-visible:shadow-focus aria-[current=page]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
  ],
  {
    variants: {
      size: { xs: 'h-control-sm text-caption', sm: 'h-control-md text-small font-medium', md: 'h-menu-item text-body', lg: 'h-control-lg text-body' },
      // The row begins at its list's start padding (right of the guides); one tree indent inside it the text lands under the
      // parent label on level 2 and one tree indent further on level 3.
      depth: { 2: 'ps-tree-indent', 3: 'ps-tree-indent' },
    },
    defaultVariants: { size: 'md', depth: 2 },
  },
);
