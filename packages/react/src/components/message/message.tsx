'use client';
import { Check, Copy, RotateCcw } from '../../icons/index.ts';
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { DotOrb } from '../../effects/dot-orb.tsx';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Size2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import {
  messageActionsVariants, messageBodyVariants, messageOrbVariants, messageVariants, toRadius2, toTone2, type LegacyRadius, type LegacyTone,
} from './message.variants.ts';

/** Message has no xl step: the bubble and the prose take the four text sizes. */
type MessageSize = Exclude<Size2, 'xl'>;

export interface MessageProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Who speaks: user = grey bubble in the interface voice; agent = prose with a meta row. Default agent. */
  author?: 'user' | 'agent';
  /** Colour of the bubble or panel. neutral is ink or grey; a status tone colours it. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis: solid, subtle, soft, outline, ghost. Unset: user soft, agent ghost (no panel). */
  variant?: Variant2;
  /** Corner radius of the bubble or panel. Unset md; on the user bubble md keeps the small sender corner. */
  radius?: BlockRadius2 | LegacyRadius;
  /** Type and inset: the user bubble steps both, the agent prose steps its type. */
  size?: MessageSize;
  /** The agent is still writing this message: aria-busy while true, and the mark moves. */
  streaming?: boolean;
  /** Agent only. Summary text of the meta row. */
  meta?: ReactNode;
  /** Agent only. Shows the copy IconButton. */
  onCopy?: () => void;
  /** Agent only. Shows the retry IconButton. */
  onRetry?: () => void;
  /** Agent only. aria-label of the copy button; required with onCopy. */
  copyLabel?: string | undefined;
  /** Agent only. aria-label of the retry button; required with onRetry. */
  retryLabel?: string | undefined;
  /** User: inline text. Agent: paragraphs (`<p>`) and MessageCode. */
  children: ReactNode;
}

/** How long the copied check stays before the copy icon returns (feedback, not a motion token). */
const COPIED_FOR_MS = 1500;

/** One turn of the transcript: a grey bubble for a person, prose with a meta row for the agent. */
export function Message({ author, tone, variant, radius, size, streaming = false, meta, onCopy, onRetry, copyLabel, retryLabel, className, children, ...props }: MessageProps) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const a = author ?? 'agent';
  const busy = streaming ? true : undefined;
  // Unset variant keeps each voice's own look: the user bubble is soft, the agent prose has no panel (ghost).
  const look = { tone: toTone2(tone), variant: variant ?? (a === 'user' ? 'soft' : 'ghost'), radius: toRadius2(radius), size };
  if (a === 'user') {
    return <div data-slot="message" data-author={a} aria-busy={busy} className={cn(messageVariants({ author: a, ...look }), className)} {...props}>{children}</div>;
  }
  const hasMeta = meta != null || onCopy !== undefined || onRetry !== undefined;
  return (
    <div data-slot="message" data-author="agent" aria-busy={busy} className={cn('group/message', messageVariants({ author: 'agent', ...look }), className)} {...props}>
      <div data-slot="message-body" data-streaming={streaming || undefined} className={messageBodyVariants({ size, streaming })}>{children}</div>
      {hasMeta && (
        <div data-slot="message-meta" className="flex items-start gap-6 text-caption tracking-[var(--cs-text-prose-tracking)] text-text-tertiary">
          {/* The agent's identity mark is the ink DotOrb (D6): it moves while the turn streams and stays still when done. */}
          <span data-slot="message-orb" aria-hidden className={messageOrbVariants()}>
            <DotOrb state="working" tone="ink" kind="progress" size={12} live={streaming} />
          </span>
          {meta != null && <span data-slot="message-summary">{meta}</span>}
          {(onCopy !== undefined || onRetry !== undefined) && (
            <span data-slot="message-actions" className={messageActionsVariants()}>
              {onCopy !== undefined && (
                <IconButton data-slot="message-copy" size="xs" label={copyLabel ?? ''} onClick={() => { onCopy(); setCopied(true); }}>
                  {copied ? <Check className="animate-pop" /> : <Copy />}
                </IconButton>
              )}
              {onRetry !== undefined && <IconButton data-slot="message-retry" size="xs" label={retryLabel ?? ''} onClick={() => onRetry()}><RotateCcw /></IconButton>}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export type MessageCodeProps = ComponentProps<'code'>;

/** Inline code inside agent prose. */
export function MessageCode({ className, ...props }: MessageCodeProps) {
  return <code data-slot="message-code" className={cn('rounded-sm bg-fill-pressed px-6 py-2 font-mono text-code', className)} {...props} />;
}
