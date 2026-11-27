import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2 } from '../../lib/common-props.ts';
import { wellCardFooterVariants, wellCardHeaderVariants, wellCardPanelVariants, wellCardVariants, type WellCardSize } from './well-card.variants.ts';

export interface WellCardProps extends ComponentProps<'div'> {
  /** Colour family of the shell: neutral (default) or a status tone (its wash and ring). */
  tone?: Tone2;
  /** Corner radius of the shell: none, xs, sm, md (default), lg or xl. */
  radius?: BlockRadius2;
  /** Elevation: none (default, the shell keeps its line), sm, md or lg. */
  shadow?: Shadow2;
  /** The bezel around the panel: xs 2, sm 3, md 4 (default), lg 6. */
  size?: WellCardSize;
}

/**
 * The double bezel: a surface-muted shell with a WellCardPanel inside that holds the content (a figure, a chart, a list
 * of rows). The title and the footer sit on the shell, around the panel. Use it for one figure or one short list that
 * should read as a sunken well; use Card for general content.
 */
export function WellCard({ tone, radius, shadow, size, className, ...props }: WellCardProps) {
  const s = size ?? 'md';
  return <div data-slot="well-card" data-size={s} className={cn(wellCardVariants({ tone: tone ?? 'neutral', radius: radius ?? 'md', shadow: shadow ?? 'none', size: s }), className)} {...props} />;
}

/** Shell header: the CardTitle (lighter, flexible), optionally a CardMeta, CardTrailing or a Badge at the end. */
export function WellCardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="well-card-header" className={cn(wellCardHeaderVariants(), className)} {...props} />;
}

/** The inner surface panel holding the content (a body: 10px gap). Bleed list rows with a negative inline margin equal to the inset. */
export function WellCardPanel({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="well-card-panel" className={cn(wellCardPanelVariants(), className)} {...props} />;
}

/** Shell footer: CardMeta lines and a CardSpacer, on the shell under the panel. */
export function WellCardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="well-card-footer" className={cn(wellCardFooterVariants(), className)} {...props} />;
}
