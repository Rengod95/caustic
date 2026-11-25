'use client';
import { Copy } from '../../icons/index.ts';
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Gap2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import {
  listDescriptionAction, listDescriptionFrameVariants, listDescriptionRow, listDescriptionTerm, listDescriptionValue, listDescriptionValueText, listDescriptionVariants,
  toListDescriptionRadius, toListDescriptionTone, type ListDescriptionLegacyRadius, type ListDescriptionLegacyTone,
} from './list-description.variants.ts';

/** Row scale: minimum height 32 · 36 · 44 · 48 (xs · sm · md · lg). */
export type ListDescriptionSize = 'xs' | 'sm' | 'md' | 'lg';

/** The list size, read by its rows. */
const SizeContext = createContext<ListDescriptionSize | undefined>(undefined);

export interface ListDescriptionRowProps extends Omit<ComponentProps<'div'>, 'children' | 'onCopy'> {
  /** The label. */
  term: ReactNode;
  /** The value content. */
  children: ReactNode;
  /** Set the value in the mono voice (ids, hashes, paths). */
  mono?: boolean;
  /** Text to copy; adds the action column with a copy IconButton xs (aria-label "Copy <term>"). */
  copyValue?: string;
  /** The copy button was activated; the argument is copyValue. The value is also written to the clipboard when available. */
  onCopy?: (value: string) => void;
}

export interface ListDescriptionProps extends ComponentProps<'dl'> {
  /** Status colour of the surface edge or fill; neutral (default) is ink. */
  tone?: Tone2 | ListDescriptionLegacyTone;
  /** Surface emphasis: outline (default), subtle, soft, solid or ghost. */
  variant?: Variant2;
  /** Corner radius of the surface; unset keeps md. */
  radius?: BlockRadius2 | ListDescriptionLegacyRadius;
  /** Row minimum height and type. */
  size?: ListDescriptionSize;
  /** Space between the rows; auto keeps them flush. */
  gap?: Gap2;
  /** Width of the term column: auto (140, default), sm 96, md 128, lg 160. */
  termWidth?: 'auto' | 'sm' | 'md' | 'lg';
  /**
   * Settings-page look: no surface (variant ghost unless set), no corner and no inline padding on the rows, so the terms
   * line up with the page content. The row dividers stay.
   */
  flush?: boolean;
  /** Accessible name of the list when it needs one. */
  'aria-label'?: string;
}

/**
 * Label and value pairs on the grouped surface. Compose with ListDescriptionRow.
 */
export function ListDescription({ tone, variant, radius, size, gap, termWidth, flush = false, className, children, ...props }: ListDescriptionProps) {
  return (
    <SizeContext.Provider value={size}>
      <dl data-slot="list-description" className={cn(listDescriptionVariants({ tone: toListDescriptionTone(tone), variant: variant ?? (flush ? 'ghost' : undefined), gap, termWidth, flush }), listDescriptionFrameVariants({ radius: toListDescriptionRadius(radius ?? (flush ? 'none' : undefined)) }), className)} {...props}>
        {children}
      </dl>
    </SizeContext.Provider>
  );
}

/** One term/value group; the third column holds the copy button when copyValue is set. */
export function ListDescriptionRow({ term, mono = false, copyValue, onCopy, className, children, ...props }: ListDescriptionRowProps) {
  const size = useContext(SizeContext);
  const copy = () => {
    if (copyValue == null) return;
    onCopy?.(copyValue);
    try { void globalThis.navigator?.clipboard?.writeText(copyValue)?.catch(() => {}); } catch { /* clipboard unavailable */ }
  };
  return (
    <div data-slot="list-description-row" className={cn(listDescriptionRow({ size }), className)} {...props}>
      <dt data-slot="list-description-term" className={listDescriptionTerm()}>{term}</dt>
      <dd data-slot="list-description-value" data-mono={mono || undefined} className={listDescriptionValue({ mono })}>
        <span data-slot="list-description-value-text" className={listDescriptionValueText()}>{children}</span>
        {copyValue != null && (
          <div data-slot="list-description-action" role="none" className={listDescriptionAction()}>
            <IconButton size="xs" label={typeof term === 'string' ? `Copy ${term}` : 'Copy'} onClick={copy}><Copy /></IconButton>
          </div>
        )}
      </dd>
    </div>
  );
}
