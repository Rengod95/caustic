'use client';
import { isValidElement, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Size2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { Button, type ButtonProps } from '../button/index.ts';
import {
  emptyStateActions, emptyStateDescription, emptyStateIcon, emptyStateLineIcon, emptyStateLineText, emptyStateMedia, emptyStateText, emptyStateTitle, emptyStateVariants,
} from './empty-state.variants.ts';

/** One structured action: a Button with a label and an optional leading icon. Unset tone / variant follow its position. */
export interface EmptyStateAction extends Omit<ButtonProps, 'children' | 'iconStart'> {
  label: ReactNode;
  icon?: ReactNode;
}

/** One, two or three actions. */
export type EmptyStateActions = [EmptyStateAction] | [EmptyStateAction, EmptyStateAction] | [EmptyStateAction, EmptyStateAction, EmptyStateAction];

/** Empty state has no xl step: the region takes the four control-family sizes. */
export type EmptyStateSize = Exclude<Size2, 'xl'>;
/** What sits above the title: the icon tile (with `icon`), or any node drawn in the media row. */
export type EmptyStateMark = 'icon';
export type EmptyStateSurface = 'dashed' | 'none';

/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 name: they read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. The agent preset is gone: it reads as the soft tile. */
export type LegacyVariant = 'agent';
/** @deprecated 1.0 value, removed in phase 5. 1.0 radius names mapped to the nearest 2.0 block radius (full → xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** @deprecated 1.0 value, removed in phase 5. The agent orb is gone: it reads as no mark. */
export type LegacyMark = 'orb';
/** @deprecated 1.0 value, removed in phase 5. The canvas dot grid is gone: it reads as no surface. */
export type LegacySurface = 'grid';

export interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Padding, tile, gaps and title step: xs inline, sm an empty list result, md (default) an empty page or panel, lg a hero. */
  size?: EmptyStateSize | undefined;
  /**
   * block (default) = the centred stack. line = one dashed row (glyph, statement, description, actions) for an empty list or
   * section that needs no page. In line the tile, media and variant do not apply: the icon is a bare glyph.
   */
  layout?: 'block' | 'line' | undefined;
  /** Colour family of the icon tile. neutral is ink (solid) or grey. */
  tone?: Tone2 | LegacyTone | undefined;
  /**
   * Emphasis of the icon tile: solid, subtle, soft, outline, ghost. dashed (default) is the soft tile in the dashed
   * region, the empty state's own look (component-specific, see the spec).
   */
  variant?: Variant2 | 'dashed' | LegacyVariant | undefined;
  /** Corner radius of the region; unset = md. */
  radius?: BlockRadius2 | LegacyRadius | undefined;
  /** What sits above the title: 'icon' (the tile with `icon`), any element (drawn in the media row) or null (nothing). Unset is 'icon'. */
  mark?: EmptyStateMark | LegacyMark | Exclude<ReactNode, string>;
  /** Outline of the region: dashed (default) or none. */
  surface?: EmptyStateSurface | LegacySurface | undefined;
  /** Glyph inside the tile. */
  icon?: ReactNode;
  /** Replaces the tile: icons or images (one or several, a fragment) drawn bare in a centred row. Decorative images take alt="". */
  media?: ReactNode;
  /** Short statement of what is missing. */
  title: ReactNode;
  /** One or two sentences: the reason and what to do. */
  description?: ReactNode;
  /**
   * One to three actions. Button elements as before, or 1–3 action objects: the first is the primary Button (ink), the
   * second secondary (neutral outline), the third quiet (neutral ghost), at the size's button step. An object's own
   * tone / variant / size win.
   */
  actions?: ReactNode | EmptyStateActions;
}

/** Emphasis ladder for action objects: primary, secondary, quiet (at most one primary action). */
const LADDER: Pick<ButtonProps, 'tone' | 'variant'>[] = [{ tone: 'neutral', variant: 'solid' }, { tone: 'neutral', variant: 'outline' }, { tone: 'neutral', variant: 'ghost' }];
const BUTTON_SIZE: Record<EmptyStateSize, EmptyStateSize> = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'md' };

const isActionList = (a: EmptyStateProps['actions']): a is EmptyStateActions =>
  Array.isArray(a) && a.length > 0 && a.every(x => x != null && typeof x === 'object' && !isValidElement(x) && 'label' in x);

const shown = (n: ReactNode) => n != null && n !== false;

/** 1.0 tone names: accent and agent read as neutral. */
function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

/** 1.0 variant agent reads as the soft tile. */
function toVariant2(variant: Variant2 | 'dashed' | LegacyVariant | undefined): Variant2 | 'dashed' | undefined {
  return variant === 'agent' ? 'soft' : variant;
}

/** 1.0 radius names to the nearest 2.0 block radius. */
function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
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

/** Fills a region that has no content yet, or no results: a mark (icon tile or media), title, reason and one to three next actions. */
export function EmptyState({
  layout, size, tone, variant, radius, mark, surface, icon, media, title, description, actions, className, ...props
}: EmptyStateProps) {
  const tileTone = toTone2(tone);
  const tileVariant = toVariant2(variant);
  const s: EmptyStateSurface | undefined = surface === 'grid' ? 'none' : surface;
  const m = mark === undefined ? 'icon' : mark === 'orb' ? null : mark;
  const list = isActionList(actions) ? actions.slice(0, 3) : undefined;
  const markNode = shown(media)
    ? <div data-slot="empty-state-media" className={emptyStateMedia({ size })}>{media}</div>
    : m === 'icon'
      ? (icon != null ? <span data-slot="empty-state-icon" aria-hidden="true" className={cn(emptyStateIcon({ size, tone: tileTone, variant: tileVariant }))}>{icon}</span> : null)
      : shown(m)
        ? <div data-slot="empty-state-media" className={emptyStateMedia({ size })}>{m}</div>
        : null;
  if (layout === 'line') {
    const bare = shown(icon) && m === 'icon' ? <span data-slot="empty-state-icon" aria-hidden="true" className={emptyStateLineIcon()}>{icon}</span> : null;
    return (
      <div
        data-slot="empty-state" data-layout="line" data-size={size ?? 'md'} data-surface={s ?? 'dashed'}
        className={cn(emptyStateVariants({ layout: 'line', size, surface: s, radius: toRadius2(radius) }), className)} {...props}
      >
        {bare}
        <div data-slot="empty-state-text" className={emptyStateLineText()}>
          <b data-slot="empty-state-title" className="font-normal">{title}</b>
          {description != null && <p data-slot="empty-state-description" className="m-0 text-small text-text-tertiary">{description}</p>}
        </div>
        {actions != null && (
          <div data-slot="empty-state-actions" data-count={list?.length} className="flex flex-none items-center gap-8">
            {list
              ? list.map(({ label, icon: glyph, ...a }, i) => <Button key={i} size="xs" {...LADDER[i]} {...a} iconStart={glyph}>{label}</Button>)
              : (actions as ReactNode)}
          </div>
        )}
      </div>
    );
  }
  return (
    <div
      data-slot="empty-state" data-size={size ?? 'md'} data-variant={tileVariant ?? 'dashed'} data-surface={s ?? 'dashed'}
      className={cn(emptyStateVariants({ layout: 'block', size, surface: s, radius: toRadius2(radius) }), className)} {...props}
    >
      {markNode}
      <div data-slot="empty-state-text" className={emptyStateText({ size })}>
        <b data-slot="empty-state-title" className={emptyStateTitle({ size })}>{title}</b>
        {description != null && <p data-slot="empty-state-description" className={emptyStateDescription()}>{description}</p>}
      </div>
      {actions != null && (
        <div data-slot="empty-state-actions" data-count={list?.length} className={emptyStateActions()}>
          {list
            ? list.map(({ label, icon: glyph, ...a }, i) => <Button key={i} size={BUTTON_SIZE[size ?? 'md']} {...LADDER[i]} {...a} iconStart={glyph}>{label}</Button>)
            : (actions as ReactNode)}
        </div>
      )}
    </div>
  );
}
