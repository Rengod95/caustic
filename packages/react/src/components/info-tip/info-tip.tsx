'use client';
import { useId, useState, type ReactNode } from 'react';
import { Info } from '../../icons/index.ts';
import { Popover } from '../popover/popover.tsx';
import { infoTipVariants } from './info-tip.variants.ts';

export interface InfoTipProps {
  /** The help text. Several strings are several lines in the panel, one each. Blank strings are dropped; with none left, nothing renders. */
  text: string | readonly string[];
  /** Accessible name of the icon button (aria-label). Default "More info". Set it when the tip explains one thing. */
  label?: string;
  /** Side of the icon the panel opens on. Flips when there is no room. Default top. */
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Alignment of the panel against the icon. Default center. */
  align?: 'start' | 'center' | 'end';
  /** Icon size: sm 14 (default) or md 16. The hit area is 24 in both. */
  size?: 'sm' | 'md';
}

/** The lines to show: a string is one line; blank lines are dropped. */
function linesOf(text: string | readonly string[]): readonly string[] {
  const lines = typeof text === 'string' ? [text] : text;
  return lines.filter(line => line.trim() !== '');
}

/**
 * A small info icon beside a label or title. Its help text opens in a Popover panel on hover, on keyboard focus, or on a
 * touch press (a touch press toggles it; a mouse press is left to hover). Escape closes only this tip. The text also sits in a
 * visually hidden span that the icon's aria-describedby points at, so a screen reader always reads it; the panel is aria-hidden.
 */
export function InfoTip({ text, label = 'More info', side = 'top', align = 'center', size = 'sm' }: InfoTipProps): ReactNode {
  const id = useId();
  const [open, setOpen] = useState(false);
  const lines = linesOf(text);
  if (lines.length === 0) return null;
  return (
    <>
      <Popover
        trigger="hover"
        size="xs"
        side={side}
        align={align}
        open={open}
        onOpenChange={setOpen}
        aria-hidden
        anchor={
          <button
            type="button"
            data-slot="info-tip"
            aria-label={label}
            aria-describedby={id}
            className={infoTipVariants({ size })}
            // Touch has no hover, so a press opens the tip and a second press closes it. A mouse press is left to hover,
            // which has already opened the tip.
            onPointerDown={e => {
              if (e.pointerType === 'touch') setOpen(!open);
            }}
            // Only a keyboard or assistive activation (detail 0) opens here; mouse and touch presses are handled above.
            onClick={e => {
              if (e.detail === 0) setOpen(true);
            }}
            // Escape closes this tip only. The key stops at the icon, so an enclosing panel does not close with it.
            onKeyDown={e => {
              if (e.key === 'Escape') e.stopPropagation();
            }}
          >
            <Info aria-hidden className="size-full" />
          </button>
        }
      >
        {lines.length === 1 ? (
          lines[0]
        ) : (
          <span className="grid gap-gap-xs whitespace-normal">
            {lines.map(line => (
              <span key={line}>{line}</span>
            ))}
          </span>
        )}
      </Popover>
      <span id={id} className="sr-only">
        {lines.join(' ')}
      </span>
    </>
  );
}
