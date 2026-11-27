'use client';
import { Check } from '../../icons/index.ts';
import { createContext, useContext, useId, useRef, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Gap2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import {
  choiceGroupAnswerDescriptionVariants, choiceGroupAnswerIndicatorVariants, choiceGroupAnswerVariants, choiceGroupCardDescriptionVariants,
  choiceGroupCardIndicatorVariants, choiceGroupCardTitleVariants, choiceGroupCardVariants, choiceGroupCheckVariants, choiceGroupPriceUnitVariants,
  choiceGroupPriceVariants, choiceGroupQuestionVariants, choiceGroupTileDescriptionVariants, choiceGroupTileIconVariants, choiceGroupTileVariants,
  choiceGroupVariants, type ChoiceLayout, type ChoiceSelection,
} from './choice-group.variants.ts';

type ChoiceType = 'single' | 'multiple';
type Columns = 'auto' | '1' | '2' | '3' | '4' | '5';
/** The item sizes: the padding and type steps of a card, tile or answer. */
export type ChoiceSize = 'xs' | 'sm' | 'md' | 'lg';

interface Ctx {
  layout: ChoiceLayout;
  type: ChoiceType;
  value: string | string[];
  select: (v: string) => void;
  disabled: boolean;
  check: boolean;
  tone: Tone2 | undefined;
  variant: Variant2 | undefined;
  radius: BlockRadius2 | undefined;
  shadow: Shadow2 | undefined;
  size: ChoiceSize | undefined;
  selection: ChoiceSelection;
}
const GroupCtx = createContext<Ctx>({
  layout: 'card', type: 'single', value: '', select: () => {}, disabled: false, check: false,
  tone: undefined, variant: undefined, radius: undefined, shadow: undefined, size: undefined, selection: 'invert',
});

/**
 * Common props (lib/common-props.ts) style every item, unset = the layout's own default: variant = the item face
 * (outline in every layout), tone = the colour of the checked mark (neutral, ink) and of a tile's status face, size =
 * padding and type (md), radius = item corners (md), shadow = item elevation (none).
 */
export interface ChoiceGroupProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange' | 'dir'> {
  /** card = whole-card options with a title, description and price · tile = a grid of equal tiles that invert when chosen · answer = rows of an indicator, a label and a hint under a question. */
  layout?: ChoiceLayout;
  /** single = a radiogroup (one value) · multiple = a group of checkboxes (a list of values). */
  type?: ChoiceType;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  /** Disables every item. */
  disabled?: boolean;
  /** Space between items: auto (the layout's own gap) or a gap token none / xs 4 / sm 8 / md 12 / lg 16 / xl 24. */
  gap?: Gap2;
  /** Colour of the checked mark and of a tile's status face; under selection tint, of the chosen face too. neutral is ink. */
  tone?: Tone2;
  variant?: Variant2;
  /** How the chosen item is marked. invert (default): an ink face with paper text. tint: a soft tone face with a stronger
   *  edge and no inversion, for a short list of choices where an ink block would be too loud. */
  selection?: ChoiceSelection;
  /** Equal columns. auto = the layout's own: card auto-fit at a 180px minimum, tile 4, answer 1. */
  columns?: Columns;
  /** Tile: corner check on the chosen tile. false (default): the inversion alone marks it; a chosen disabled tile always shows it. */
  check?: boolean;
  radius?: BlockRadius2;
  shadow?: Shadow2;
  size?: ChoiceSize;
  /** Labels the group and renders above the items in the voice serif (the agent's question). */
  question?: ReactNode;
}

const ARROWS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** One or several choices from a set, as cards, tiles or answer rows. One radiogroup (or checkbox group) with roving focus. */
export function ChoiceGroup({
  layout, type = 'single', value, defaultValue, onValueChange, disabled = false, columns, check = false, gap, question,
  tone, variant, radius, shadow, size, selection = 'invert', className, onKeyDown, children, ...props
}: ChoiceGroupProps) {
  const resolved: ChoiceLayout = layout ?? 'card';
  const [current, setCurrent] = useControllableState<string | string[]>({ value, defaultValue: defaultValue ?? (type === 'single' ? '' : []), onChange: onValueChange });
  const ref = useRef<HTMLDivElement>(null);
  const questionId = useId();
  const select = (v: string) => {
    if (type === 'single') setCurrent(v);
    else { const list = Array.isArray(current) ? current : []; setCurrent(list.includes(v) ? list.filter(x => x !== v) : [...list, v]); }
  };
  // Single: arrow keys choose the item they move to, so the selection never lags behind roving focus. Multiple: every
  // checkbox is its own tab stop and Space toggles it.
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || type !== 'single' || disabled) return;
    const step = ARROWS[e.key];
    if (!step) return;
    const items = [...(ref.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)') ?? [])];
    if (!items.length) return;
    const i = items.findIndex(el => el === document.activeElement);
    const next = items[(i + step + items.length) % items.length];
    e.preventDefault();
    next?.focus();
    if (next?.dataset.value !== undefined) setCurrent(next.dataset.value);
  };
  const cols = columns ?? (resolved === 'tile' ? '4' : 'auto');
  const named = question != null && props['aria-label'] == null && props['aria-labelledby'] == null;
  return (
    <GroupCtx.Provider value={{ layout: resolved, type, value: current, select, disabled, check, tone, variant, radius, shadow, size, selection }}>
      <div
        ref={ref} role={type === 'single' ? 'radiogroup' : 'group'} aria-disabled={disabled || undefined} aria-labelledby={named ? questionId : undefined}
        data-slot="choice-group" data-layout={resolved} data-type={type} data-columns={cols}
        className={cn(choiceGroupVariants({ layout: resolved, columns: cols, gap }), className)} onKeyDown={handleKeyDown} {...props}
      >
        {question != null && <span id={questionId} data-slot="choice-group-question" className={choiceGroupQuestionVariants()}>{question}</span>}
        {children}
      </div>
    </GroupCtx.Provider>
  );
}

export interface ChoiceGroupItemProps extends Omit<ComponentProps<'button'>, 'value' | 'title' | 'children' | 'type'> {
  /** Identity of the option (the radio or checkbox value). */
  value: string;
  /** Option name: card title, tile name, answer label. */
  title: ReactNode;
  /** Card: one line under the title · tile: the caption under the name · answer: the hint under the label. */
  description?: ReactNode;
  /** Glyph: above the name on a tile (the tile takes the glyph layout), before the title on a card. Decorative. */
  icon?: ReactNode;
  /** Card: large figure on its own row. */
  price?: ReactNode;
  /** Card: unit after the figure, e.g. " / month". */
  priceUnit?: ReactNode;
}

export function ChoiceGroupItem({ value, title, description, icon, price, priceUnit, disabled, className, onClick, ...props }: ChoiceGroupItemProps) {
  const ctx = useContext(GroupCtx);
  const multiple = ctx.type === 'multiple';
  const checked = multiple ? Array.isArray(ctx.value) && ctx.value.includes(value) : ctx.value === value;
  const off = disabled || ctx.disabled;
  const role = multiple ? 'checkbox' : 'radio';
  // Roving focus (single): the chosen item is the tab stop; with nothing chosen every item is.
  const tabIndex = multiple || checked || !ctx.value ? 0 : -1;
  const choose = (e: Parameters<NonNullable<ComponentProps<'button'>['onClick']>>[0]) => { onClick?.(e); if (!e.defaultPrevented) ctx.select(value); };
  const tone: Tone2 = ctx.tone ?? 'neutral';
  const common = { 'data-layout': ctx.layout, 'data-value': value, disabled: off, tabIndex } as const;
  const state = { role, 'aria-checked': checked, 'data-state': checked ? 'checked' : 'unchecked' } as const;

  if (ctx.layout === 'card') {
    return (
      <button
        type="button" data-slot="choice-group-item" {...common} {...state} data-type={role} data-variant={ctx.variant ?? 'outline'}
        className={cn(choiceGroupCardVariants({ variant: ctx.variant, size: ctx.size, radius: ctx.radius, shadow: ctx.shadow, selection: ctx.selection, tone }), className)}
        onClick={choose} {...props}
      >
        <b data-slot="choice-group-title" className={cn(choiceGroupCardTitleVariants({ size: ctx.size, selection: ctx.selection }), icon != null && 'flex items-center gap-8')}>
          {icon != null && <span data-slot="choice-group-icon" aria-hidden="true" className={choiceGroupTileIconVariants()}>{icon}</span>}
          {title}
        </b>
        <span aria-hidden data-slot="choice-group-indicator" className={choiceGroupCardIndicatorVariants({ tone, selection: ctx.selection })}>
          <span data-slot="choice-group-indicator-dot" className="size-radio-dot rounded-full bg-current opacity-0 group-data-[state=checked]/choice:opacity-100 group-data-[state=checked]/choice:animate-pop group-data-[type=checkbox]/choice:hidden" />
          <Check className="hidden opacity-0 group-data-[type=checkbox]/choice:block group-data-[state=checked]/choice:opacity-100 group-data-[state=checked]/choice:animate-pop" />
        </span>
        {description != null && <span data-slot="choice-group-description" className={choiceGroupCardDescriptionVariants({ size: ctx.size, selection: ctx.selection })}>{description}</span>}
        {price != null && (
          <span data-slot="choice-group-price" className={choiceGroupPriceVariants({ selection: ctx.selection })}>
            {price}
            {priceUnit != null && <small data-slot="choice-group-price-unit" className={choiceGroupPriceUnitVariants({ selection: ctx.selection })}>{priceUnit}</small>}
          </span>
        )}
      </button>
    );
  }

  if (ctx.layout === 'tile') {
    return (
      <button
        type="button" data-slot="choice-group-item" {...common} {...state}
        className={cn(choiceGroupTileVariants({ glyph: icon != null, tone: ctx.tone, variant: ctx.variant, radius: ctx.radius, shadow: ctx.shadow, size: ctx.size, selection: ctx.selection }), className)}
        onClick={choose} {...props}
      >
        {icon != null && <span data-slot="choice-group-icon" aria-hidden="true" className={choiceGroupTileIconVariants()}>{icon}</span>}
        <span data-slot="choice-group-title">{title}</span>
        {description != null && <span data-slot="choice-group-description" className={choiceGroupTileDescriptionVariants({ selection: ctx.selection })}>{description}</span>}
        {/* Under invert the inversion marks an enabled choice; a disabled tile drops it, so the check is its mark. */}
        {checked && (off || ctx.check) && <span data-slot="choice-group-check" aria-hidden="true" className={choiceGroupCheckVariants()}><Check /></span>}
      </button>
    );
  }

  return (
    <button
      type="button" data-slot="choice-group-item" {...common} {...state}
      className={cn(choiceGroupAnswerVariants({ variant: ctx.variant, size: ctx.size, radius: ctx.radius, shadow: ctx.shadow, selection: ctx.selection, tone }), className)}
      onClick={choose} {...props}
    >
      <span data-slot="choice-group-indicator" aria-hidden="true" className={choiceGroupAnswerIndicatorVariants({ type: ctx.type, tone, selection: ctx.selection })}>
        {checked && (multiple ? <Check aria-hidden className="size-icon-sm stroke-3 animate-pop" /> : <span className="size-radio-dot rounded-full bg-current animate-pop" />)}
      </span>
      <span data-slot="choice-group-title" className="block">
        {title}
        {description != null && <span data-slot="choice-group-description" className={choiceGroupAnswerDescriptionVariants({ size: ctx.size, selection: ctx.selection })}>{description}</span>}
      </span>
    </button>
  );
}
