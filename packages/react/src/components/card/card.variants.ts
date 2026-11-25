import { cva, type VariantProps } from 'class-variance-authority';
import type { BlockRadius2, Shadow2, Size, Tone2 } from '../../lib/common-props.ts';

/** Card size: the common scale, plus the deprecated names regular (= md) and compact (= sm). */
export type CardSize = Size | 'regular' | 'compact';

/** Maps the deprecated regular / compact names onto the common size scale. */
export const cardSize = (size?: CardSize | null): Size | undefined => (size === 'regular' ? 'md' : size === 'compact' ? 'sm' : (size ?? undefined));

/** The emphasis of the one card root (Card, CardLink and CardChoice take the same set), strongest first after the resting card. */
export type CardVariant = 'surface' | 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost' | 'dashed' | 'well';

/** @deprecated 1.0 values, removed in phase 5. Mapped by toCardVariant. */
export type LegacyCardVariant = 'plain' | 'glass' | 'agent' | 'spotlight' | 'feature';
/** @deprecated 1.0 values, removed in phase 5. Mapped by toCardTone to neutral. */
export type LegacyCardTone = 'accent' | 'agent';
/** @deprecated 1.0 values, removed in phase 5. Mapped by toCardRadius: 2xs → xs, 2xl → md, 3xl → lg, 4xl → xl, full → xl. */
export type LegacyCardRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** @deprecated 1.0 values, removed in phase 5. Mapped by toCardShadow: 1 → sm, 2 and 3 → md, 4 and 5 → lg. */
export type LegacyCardShadow = '1' | '2' | '3' | '4' | '5';
/** The root's layout: hug stacks the sections from the top (default), fill spreads them over the height. */
export type CardLayout = 'hug' | 'fill';

/** Deprecated 1.0 values map to the nearest 2.0 value before the cva calls, so the cva only sees 2.0 keys. */
export function toCardTone(tone: Tone2 | LegacyCardTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

export function toCardVariant(variant: CardVariant | LegacyCardVariant | undefined): CardVariant | undefined {
  switch (variant) {
    case 'plain':
      return 'ghost';
    case 'glass':
    case 'agent':
    case 'spotlight':
    case 'feature':
      return 'surface';
    default:
      return variant;
  }
}

export function toCardRadius(radius: BlockRadius2 | LegacyCardRadius | undefined): BlockRadius2 | undefined {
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

/** glass kept its elevation 2 (md) when no shadow is set. */
export function toCardShadow(shadow: Shadow2 | LegacyCardShadow | undefined, variant: CardVariant | LegacyCardVariant | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1':
      return 'sm';
    case '2':
    case '3':
      return 'md';
    case '4':
    case '5':
      return 'lg';
    case undefined:
      return variant === 'glass' ? 'md' : undefined;
    default:
      return shadow;
  }
}

const OVERLAY_HOVER = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
const OVERLAY_PRESSED = 'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';

/** Solid cards: the text parts take the on-colour set on the root (--card-on). Nested controls keep their own colours. */
const SOLID_PARTS = [
  '[&_[data-slot=card-eyebrow]]:text-(--card-on)', '[&_[data-slot=card-title]]:text-(--card-on)', '[&_[data-slot=card-description]]:text-(--card-on)',
  '[&_[data-slot=card-body]]:text-(--card-on)', '[&_[data-slot=card-meta]]:text-(--card-on)', '[&_[data-slot=card-headline]]:text-(--card-on)',
  '[&_[data-slot=card-arrow]]:text-(--card-on)',
].join(' ');

/**
 * The card root: the one inset and the one gap, stepped by size (xs 8 / 6, sm 12 / 8, md 15 x 14 / 10, lg 20 / 12), its
 * radius, its elevation and its emphasis (variant) with the tone. See the spec for the meaning of each value.
 * - surface (default): surface fill with the 1px inside line (shadow-edge). A non-neutral tone replaces the line with its inset ring.
 * - solid: the tone solid fill, the text parts take the on-colour. neutral is ink (surface-inverse with text-inverse).
 * - subtle: the soft face with the 1px tone edge (inset ring).
 * - soft: the tone wash, no edge.
 * - outline: no fill, a 1px edge (border; border-strong on hover); a tone takes the tone edge. Quieter text.
 * - ghost: transparent, no edge.
 * - dashed: the add card, a dashed outline, centred, secondary text. Component-specific.
 * - well: the double bezel: a surface-muted shell with a surface panel inside (CardPanel). Component-specific.
 * A cover (CardCover) pulls the edge out: the card draws its line as an outer ring, because the picture covers an inside one.
 */
export const cardVariants = cva(
  [
    'group/card relative flex min-w-0 flex-col font-ui text-text [--card-cover-panel:var(--cs-color-surface)]',
    'has-[[data-slot=card-cover]]:overflow-hidden',
    'has-[[data-slot=card-cover][data-layout=overlay]]:gap-0 has-[[data-slot=card-cover][data-layout=overlay]]:p-0 has-[[data-slot=card-cover][data-layout=overlay]]:text-text-inverse',
  ],
  {
    variants: {
      size: {
        xs: 'gap-6 p-8',
        sm: 'gap-8 px-inset-compact-x py-inset-compact-y',
        md: 'gap-10 px-inset-regular-x py-inset-regular-y',
        lg: 'gap-12 p-20',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        surface: 'bg-surface',
        solid: '',
        subtle: '',
        soft: '',
        outline: 'bg-transparent font-medium transition-[box-shadow] duration-quick ease-out [&_[data-slot=card-title]]:text-body [&_[data-slot=card-description]]:text-text-tertiary',
        ghost: 'bg-transparent',
        dashed: 'min-h-card-add flex-row items-center justify-center gap-6 bg-transparent text-body text-text-secondary outline-1 -outline-offset-1 outline-dashed outline-border-strong',
        well: 'gap-0 bg-surface-muted p-4 [--card-cover-panel:var(--cs-color-surface-muted)]',
      },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      layout: { hug: '', fill: 'justify-between' },
      // flush: no inset and no gap, the rows run to the edge and the card clips them (a list card). divided: a hairline between direct children.
      flush: { true: 'gap-0! overflow-hidden p-0!', false: '' },
      divided: { true: '[&>*+*]:border-t [&>*+*]:border-border-subtle', false: '' },
    },
    compoundVariants: [
      // surface: the 1px inside line is the resting edge; a tone replaces it with its ring; an explicit shadow replaces the line
      { variant: 'surface', tone: 'neutral', shadow: 'none', class: 'shadow-edge has-[[data-slot=card-cover]]:shadow-[0_0_0_1px_var(--cs-color-border-subtle)]' },
      { variant: 'surface', tone: 'success', class: 'inset-ring inset-ring-success-edge has-[[data-slot=card-cover]]:inset-ring-0 has-[[data-slot=card-cover]]:shadow-[0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'surface', tone: 'warning', class: 'inset-ring inset-ring-warning-edge has-[[data-slot=card-cover]]:inset-ring-0 has-[[data-slot=card-cover]]:shadow-[0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'surface', tone: 'danger', class: 'inset-ring inset-ring-danger-edge has-[[data-slot=card-cover]]:inset-ring-0 has-[[data-slot=card-cover]]:shadow-[0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'surface', tone: 'info', class: 'inset-ring inset-ring-info-edge has-[[data-slot=card-cover]]:inset-ring-0 has-[[data-slot=card-cover]]:shadow-[0_0_0_1px_var(--cs-color-info-edge)]' },
      // solid: ink for neutral, the tone solid otherwise; the on-colour is --card-on for the text parts
      { variant: 'solid', tone: 'neutral', class: `bg-surface-inverse text-text-inverse [--card-on:var(--cs-color-text-inverse)] [--card-cover-panel:var(--cs-color-surface-inverse)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'success', class: `bg-success-solid text-success-on [--card-on:var(--cs-color-success-on)] [--card-cover-panel:var(--cs-color-success-solid)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'warning', class: `bg-warning-solid text-warning-on [--card-on:var(--cs-color-warning-on)] [--card-cover-panel:var(--cs-color-warning-solid)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'danger', class: `bg-danger-solid text-danger-on [--card-on:var(--cs-color-danger-on)] [--card-cover-panel:var(--cs-color-danger-solid)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'info', class: `bg-info-solid text-info-on [--card-on:var(--cs-color-info-on)] [--card-cover-panel:var(--cs-color-info-solid)] ${SOLID_PARTS}` },
      // subtle: the soft face with the 1px tone edge (inset ring, composes with a shadow)
      { variant: 'subtle', tone: 'neutral', class: 'bg-surface-muted inset-ring inset-ring-border [--card-cover-panel:var(--cs-color-surface-muted)]' },
      { variant: 'subtle', tone: 'success', class: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge [--card-cover-panel:var(--cs-color-success-wash)]' },
      { variant: 'subtle', tone: 'warning', class: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge [--card-cover-panel:var(--cs-color-warning-wash)]' },
      { variant: 'subtle', tone: 'danger', class: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge [--card-cover-panel:var(--cs-color-danger-wash)]' },
      { variant: 'subtle', tone: 'info', class: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge [--card-cover-panel:var(--cs-color-info-wash)]' },
      // soft: the tone wash (neutral: surface-muted), no edge
      { variant: 'soft', tone: 'neutral', class: 'bg-surface-muted [--card-cover-panel:var(--cs-color-surface-muted)]' },
      { variant: 'soft', tone: 'success', class: 'bg-success-wash text-success-text [--card-cover-panel:var(--cs-color-success-wash)]' },
      { variant: 'soft', tone: 'warning', class: 'bg-warning-wash text-warning-text [--card-cover-panel:var(--cs-color-warning-wash)]' },
      { variant: 'soft', tone: 'danger', class: 'bg-danger-wash text-danger-text [--card-cover-panel:var(--cs-color-danger-wash)]' },
      { variant: 'soft', tone: 'info', class: 'bg-info-wash text-info-text [--card-cover-panel:var(--cs-color-info-wash)]' },
      // outline: the neutral edge is border, border-strong on hover; a tone takes its edge
      { variant: 'outline', tone: 'neutral', class: 'inset-ring inset-ring-border hover:inset-ring-border-strong' },
      { variant: 'outline', tone: 'success', class: 'inset-ring inset-ring-success-edge' },
      { variant: 'outline', tone: 'warning', class: 'inset-ring inset-ring-warning-edge' },
      { variant: 'outline', tone: 'danger', class: 'inset-ring inset-ring-danger-edge' },
      { variant: 'outline', tone: 'info', class: 'inset-ring inset-ring-info-edge' },
      // dashed: a tone takes its text and its dashed edge
      { variant: 'dashed', tone: 'success', class: 'text-success-text outline-success-edge' },
      { variant: 'dashed', tone: 'warning', class: 'text-warning-text outline-warning-edge' },
      { variant: 'dashed', tone: 'danger', class: 'text-danger-text outline-danger-edge' },
      { variant: 'dashed', tone: 'info', class: 'text-info-text outline-info-edge' },
      // well: the bezel steps with the size; the neutral shell has the line, a tone shell takes the tone wash and ring
      { variant: 'well', size: 'xs', class: 'p-2' },
      { variant: 'well', size: 'sm', class: 'p-4' },
      { variant: 'well', size: 'lg', class: 'p-6' },
      { variant: 'well', tone: 'neutral', shadow: 'none', class: 'shadow-edge' },
      { variant: 'well', tone: 'success', class: 'bg-success-wash inset-ring inset-ring-success-edge [--card-cover-panel:var(--cs-color-success-wash)]' },
      { variant: 'well', tone: 'warning', class: 'bg-warning-wash inset-ring inset-ring-warning-edge [--card-cover-panel:var(--cs-color-warning-wash)]' },
      { variant: 'well', tone: 'danger', class: 'bg-danger-wash inset-ring inset-ring-danger-edge [--card-cover-panel:var(--cs-color-danger-wash)]' },
      { variant: 'well', tone: 'info', class: 'bg-info-wash inset-ring inset-ring-info-edge [--card-cover-panel:var(--cs-color-info-wash)]' },
    ],
    defaultVariants: { size: 'md', tone: 'neutral', variant: 'surface', radius: 'md', shadow: 'none', layout: 'hug', flush: false, divided: false },
  },
);

/** The static surface card is for reading: its body reads in text. Link and choice cards and the other skins keep text-secondary. */
export const cardReadingVariants = cva('[&_[data-slot=card-body]]:text-text');

/**
 * CardLink and CardChoice: the whole card is one target. Hover lays the fill-hover overlay over the face and pressing lays
 * fill-pressed; no lift, no scale. Focus draws the focus ring (shadow-focus).
 */
export const cardTargetVariants = cva([
  'cursor-pointer text-left no-underline outline-none transition-[box-shadow,background-color,color] duration-quick ease-out',
  OVERLAY_HOVER,
  OVERLAY_PRESSED,
  'focus-visible:shadow-focus',
]);

/** The dashed add card: the same overlays as a target; a neutral one also lifts its label to text. */
export const cardAddTargetVariants = cva(
  ['cursor-pointer outline-none transition-[background-color,color] duration-quick ease-out focus-visible:shadow-focus', OVERLAY_HOVER, OVERLAY_PRESSED],
  { variants: { neutral: { true: 'hover:text-text', false: '' } } },
);

/**
 * CardChoice selected: the card inverts to ink (selected utility, owner 2026-10-26) in every skin and tone: surface-inverse
 * fill, text-inverse text, no edge. Its parts invert with it. A disabled selected card drops the inversion. Focus draws the
 * ring only, and keeps it over the inverted card.
 */
export const cardChoiceVariants = cva([
  'data-[state=checked]:not-disabled:bg-surface-inverse data-[state=checked]:not-disabled:text-text-inverse',
  'data-[state=checked]:not-disabled:shadow-none data-[state=checked]:not-disabled:inset-ring-0',
  'data-[state=checked]:not-disabled:[&_[data-slot=card-eyebrow]]:text-text-inverse data-[state=checked]:not-disabled:[&_[data-slot=card-title]]:text-text-inverse',
  'data-[state=checked]:not-disabled:[&_[data-slot=card-description]]:text-text-inverse data-[state=checked]:not-disabled:[&_[data-slot=card-body]]:text-text-inverse',
  'data-[state=checked]:not-disabled:[&_[data-slot=card-meta]]:text-text-inverse',
  'data-[state=checked]:not-disabled:focus-visible:shadow-focus',
]);

export const cardHeaderVariants = cva('flex gap-12', {
  variants: {
    headerAlign: { start: 'items-start', center: 'items-center' },
    // shell: the header of a well card sits on the shell with its own padding; its title is one step lighter (text-secondary).
    density: { default: '', shell: 'px-12 pb-12 pt-10 [&_[data-slot=card-title]]:min-w-0 [&_[data-slot=card-title]]:flex-1 [&_[data-slot=card-title]]:text-text-secondary' },
  },
  defaultVariants: { headerAlign: 'start', density: 'default' },
});

/** The leading tile: a square box with the 18px glyph centred in it. */
export const cardIconVariants = cva('inline-flex size-card-tile flex-none items-center justify-center rounded-md bg-surface-muted text-text [&_svg]:size-card-glyph');

export const cardTitleVariants = cva('block font-ui text-title-sm text-text');

/** Divided footers bleed to the card edge with a negative margin equal to the inset of the card size. */
export const cardFooterVariants = cva('flex flex-wrap items-center gap-8', {
  variants: {
    footer: {
      start: '',
      end: 'justify-end',
      divided: [
        '-mx-inset-regular-x -mb-inset-regular-y mt-4 border-t border-border-subtle px-inset-regular-x py-12',
        'group-data-[size=xs]/card:-mx-8 group-data-[size=xs]/card:-mb-8 group-data-[size=xs]/card:px-8',
        'group-data-[size=sm]/card:-mx-inset-compact-x group-data-[size=sm]/card:-mb-inset-compact-y group-data-[size=sm]/card:px-inset-compact-x',
        'group-data-[size=lg]/card:-mx-20 group-data-[size=lg]/card:-mb-20 group-data-[size=lg]/card:px-20',
      ],
      block: '[&>*]:flex-1',
    },
    // shell: the footer of a well card sits on the shell with its own padding.
    density: { default: '', shell: 'px-12 pb-8 pt-10' },
  },
  defaultVariants: { footer: 'start', density: 'default' },
});

/** Parts after a cover paint above its content panel. */
export const cardAboveCoverVariants = cva('group-has-[[data-slot=card-cover][data-layout=cover]]/card:relative');

/** Inset surface panel of the well card: concentric with the shell (radius md − the 4px bezel, so sm). */
export const cardPanelVariants = cva([
  'grid min-w-0 gap-10 rounded-sm bg-surface px-inset-regular-x py-inset-regular-y font-ui text-body text-text-secondary',
  'shadow-edge [&_p]:m-0',
]);

/** Large title of a hero tile. Small tiles use CardTitle. */
export const cardHeadlineVariants = cva('block font-ui text-title text-balance text-text');

/** Inset visual well pushed to the bottom; fills the remaining height. */
export const cardVisualVariants = cva('mt-auto grid min-h-feature-visual-min flex-1 place-items-center rounded-sm bg-bg-sunken');

/** Link card: arrow-up-right at the trailing end of the header; nudges on card hover. */
export const cardArrowVariants = cva([
  'inline-flex size-icon-sm flex-none text-text-tertiary hover:text-text [&_svg]:size-full',
  'transition-[translate,color] duration-[var(--cs-duration-spring),var(--cs-duration-quick)] ease-[var(--cs-ease-spring),var(--cs-ease-out)]',
  'group-hover/card:translate-x-2 group-hover/card:-translate-y-2 group-hover/card:text-text',
]);

/**
 * Choice card: the decorative radio (or checkbox) mark. Unchecked, a surface disc with a 1px inside border-strong line.
 * Checked, the card is ink, so the disc is paper (text-inverse) with an ink dot (surface-inverse) or an ink check.
 */
export const cardIndicatorVariants = cva([
  'pointer-events-none inline-grid size-check flex-none place-items-center rounded-full bg-surface text-surface-inverse shadow-edge-strong transition-control [&_svg]:size-12',
  'group-data-[type=checkbox]/card:rounded-sm',
  'group-data-[state=checked]/card:bg-text-inverse group-data-[state=checked]/card:shadow-none',
]);

/**
 * Full-bleed media box: pulls out to the card edge by the inset of the card size; 4px under it makes the inset before
 * the header. cover: a 16:9 window, not a positioned box: the picture is positioned against the card and fills it, and the
 * ::after (at the window's bottom edge) is the content panel, filled with the card surface (--card-cover-panel) and opaque
 * behind the parts that follow; the card clips its overflow. overlay: 4/5, no bleed.
 */
export const cardCoverVariants = cva(
  [
    'group/cover relative -mx-inset-regular-x -mt-inset-regular-y mb-4 aspect-16/9 overflow-hidden',
    'group-data-[size=xs]/card:-mx-8 group-data-[size=xs]/card:-mt-8',
    'group-data-[size=sm]/card:-mx-inset-compact-x group-data-[size=sm]/card:-mt-inset-compact-y',
    'group-data-[size=lg]/card:-mx-20 group-data-[size=lg]/card:-mt-20',
    'data-[layout=overlay]:m-0 data-[layout=overlay]:aspect-4/5',
    'data-[layout=cover]:static data-[layout=cover]:aspect-auto data-[layout=cover]:overflow-visible',
    'data-[layout=cover]:before:block data-[layout=cover]:before:pt-[calc(100%*9/16)] data-[layout=cover]:before:content-[""]',
    'data-[layout=cover]:after:pointer-events-none data-[layout=cover]:after:absolute data-[layout=cover]:after:inset-x-0 data-[layout=cover]:after:h-screen data-[layout=cover]:after:content-[""]',
    'data-[layout=cover]:after:bg-(--card-cover-panel)',
  ],
  {
    variants: { layout: { cover: '', overlay: '' } },
    defaultVariants: { layout: 'cover' },
  },
);

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardHeaderVariantProps = VariantProps<typeof cardHeaderVariants>;
export type CardFooterVariantProps = VariantProps<typeof cardFooterVariants>;
