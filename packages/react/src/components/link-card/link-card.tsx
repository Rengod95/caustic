'use client';
import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps, MouseEventHandler } from 'react';
import { ArrowUpRight } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import { cardSkin, type CardSkinProps } from '../card/card.tsx';
import { linkCardArrowVariants, linkCardVariants } from './link-card.variants.ts';

export interface LinkCardProps extends Omit<ComponentProps<'a'>, 'onClick' | 'type'>, CardSkinProps {
  /** Render the child element (a router link) as the card. */
  asChild?: boolean;
  /** a (default) navigates with href; button is an in-place action. */
  as?: 'a' | 'button';
  onClick?: MouseEventHandler<HTMLElement>;
}

/**
 * A card that is one target: the whole card navigates (href or asChild). Hover lays the fill-hover overlay over it and
 * pressing lays fill-pressed; the card does not move. Put a LinkCardArrow at the end of the header and the Card parts
 * inside. as="button" makes it an in-place action. Nothing interactive goes inside.
 */
export function LinkCard({ asChild, as, variant, tone, size, radius, shadow, flush, divided, className, ...props }: LinkCardProps) {
  const k = cardSkin({ variant, tone, size, radius, shadow, flush, divided });
  const cls = cn(k.cls, linkCardVariants(), className);
  const attrs = { 'data-slot': 'link-card', 'data-variant': k.v, 'data-size': k.s, className: cls } as const;
  if (asChild) return <Slot {...attrs} {...(props as ComponentProps<typeof Slot>)} />;
  if (as === 'button') return <button type="button" {...attrs} {...(props as ComponentProps<'button'>)} />;
  return <a {...attrs} {...props} />;
}

/** Arrow-up-right (14px, decorative) at the trailing end of the header; moves 2px up and right while the card is hovered. */
export function LinkCardArrow({ className, ...props }: ComponentProps<'span'>) {
  return <span aria-hidden data-slot="link-card-arrow" className={cn(linkCardArrowVariants(), className)} {...props}><ArrowUpRight /></span>;
}
