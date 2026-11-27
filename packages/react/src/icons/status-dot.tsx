'use client';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib/cn.ts';
import { DotOrb, type DotOrbSize, type DotOrbTone } from './dot-orb.tsx';
import { statusToneOf, type StatusTone, type StatusWord } from './status-tone.ts';

/** Icon size on the icon scale: xs 12 (default), sm 14, md 16, lg 20 px. */
export type StatusDotSize = 'xs' | 'sm' | 'md' | 'lg';

export interface StatusDotProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Colour of the dot. neutral is the ink orb. */
  tone?: StatusTone | undefined;
  /** A status word (ready, connected, expired ...). Gives the tone through the shared toneMap; an explicit tone wins. */
  status?: StatusWord | undefined;
  /** Icon size: xs 12 (default), sm 14, md 16, lg 20 px. */
  size?: StatusDotSize | undefined;
  /** The state is in progress or happening now, so the orb moves. Unset is a still orb: a status is information, not activity. */
  live?: boolean | undefined;
  /** Accessible name. Given: role img with this label. Unset: the dot is decorative (aria-hidden) and the state is written next to it. */
  title?: string | undefined;
}

const ORB_SIZE: Record<StatusDotSize, DotOrbSize> = { xs: 12, sm: 14, md: 16, lg: 20 };
const ORB_TONE: Record<StatusTone, DotOrbTone> = { neutral: 'ink', success: 'success', warning: 'warning', danger: 'danger', info: 'info' };
const TONE_CLASS: Record<StatusTone, string> = { neutral: '', success: 'text-success', warning: 'text-warning', danger: 'text-danger', info: 'text-info' };
const BOX_CLASS: Record<StatusDotSize, string> = { xs: 'size-icon-xs', sm: 'size-icon-sm', md: 'size-icon-md', lg: 'size-icon-lg' };

/** A status as a small dotted orb in the tone colour. It is a graphic: write the state in words beside it. */
export function StatusDot({ tone, status, size = 'xs', live = false, title, className, ...props }: StatusDotProps): ReactNode {
  const t: StatusTone = tone ?? (status === undefined ? 'neutral' : statusToneOf(status));
  const labelled = title !== undefined;
  return (
    <span
      data-slot="status-dot" data-tone={t} data-size={size}
      role={labelled ? 'img' : undefined} aria-label={title} aria-hidden={labelled ? undefined : true}
      className={cn('inline-flex flex-none items-center justify-center', BOX_CLASS[size], TONE_CLASS[t], className)} {...props}
    >
      <DotOrb state="listening" tone={ORB_TONE[t]} kind="mark" size={ORB_SIZE[size]} live={live} />
    </span>
  );
}
