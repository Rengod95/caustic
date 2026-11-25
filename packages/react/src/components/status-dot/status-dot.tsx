'use client';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { DotOrb, type DotOrbTone } from '../../effects/dot-orb.tsx';
import { statusToneOf, type StatusTone, type StatusWord } from './tone-map.ts';
import { statusDotLabelVariants, statusDotMarkVariants, statusDotVariants } from './status-dot.variants.ts';

export interface StatusDotProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Colour of the dot only; the label stays secondary text. */
  tone?: StatusTone;
  /** A status word (ready, connected, expired ...). Gives the tone through the shared toneMap; an explicit tone wins. */
  status?: StatusWord;
  /** The state in words. */
  label: ReactNode;
  /** The state is in progress or happening now, so the orb moves. Unset is a still orb: a status is information, not activity. */
  live?: boolean;
}

const ORB_TONE: Record<StatusTone, DotOrbTone> = { neutral: 'ink', success: 'success', warning: 'warning', danger: 'danger', info: 'info' };

/** A status dot and its words. The tone colours the dot, never the text. */
export function StatusDot({ tone, status, label, live = false, className, ...props }: StatusDotProps) {
  const t = tone ?? (status === undefined ? 'neutral' : statusToneOf(status));
  return (
    <span data-slot="status-dot" data-tone={t} className={cn(statusDotVariants(), className)} {...props}>
      <span data-slot="status-dot-dot" data-tone={t} aria-hidden className={statusDotMarkVariants({ tone: t })}>
        <DotOrb state="listening" tone={ORB_TONE[t]} kind="mark" size={12} live={live} />
      </span>
      <span data-slot="status-dot-label" className={statusDotLabelVariants()}>{label}</span>
    </span>
  );
}
