'use client';
import type { ReactNode } from 'react';
import type { BlockRadius2, Size2, Tone2 } from '../../lib/common-props.ts';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion.tsx';

export interface DisclosureProps {
  /** The header text. */
  title: ReactNode;
  /** A count or short value after the title, tertiary. Plain text, not a badge. */
  count?: ReactNode;
  /** Leading icon before the title (after the chevron). */
  icon?: ReactNode;
  /** Controlled open state. */
  open?: boolean | undefined;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Header row height and type: xs 28 · sm 32 (default) · md 48 · lg 48 with larger type. */
  size?: Exclude<Size2, 'xl'> | undefined;
  /** Status colour of the icon and chevron. */
  tone?: Tone2 | undefined;
  /** Corner radius of the header hover fill. Default sm. */
  radius?: BlockRadius2 | undefined;
  disabled?: boolean | undefined;
  /** The folded content. Animated with the Collapse motion; unmounted while closed. */
  children?: ReactNode;
  className?: string | undefined;
}

/**
 * One bare folding section: a ghost Accordion with a single item, the chevron before the title and a count after it.
 * Use it for "advanced" fields, a group of rows or a thinking block that the person can fold.
 */
export function Disclosure({ title, count, icon, open, defaultOpen, onOpenChange, size = 'sm', tone, radius = 'sm', disabled, children, className }: DisclosureProps) {
  const controlled = open === undefined ? undefined : open ? 'item' : '';
  return (
    <Accordion
      type="single" collapsible variant="ghost" size={size} radius={radius} disabled={disabled ?? false} className={className}
      {...(tone !== undefined ? { tone } : {})}
      {...(controlled !== undefined ? { value: controlled } : { defaultValue: defaultOpen ? 'item' : '' })}
      onValueChange={next => onOpenChange?.(next === 'item')}
    >
      <AccordionItem value="item">
        <AccordionTrigger chevron="start" icon={icon} accessory={count != null ? <span className="text-text-tertiary tabular-nums">{count}</span> : undefined}>{title}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
