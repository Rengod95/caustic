'use client';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { X } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import {
  noticeActions, noticeCardVariants, noticeDescription, noticeDismissBox, noticeHead, noticeMain, noticeText, noticeTitle,
} from './notice-card.variants.ts';

export interface NoticeCardProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Status. Sets the edge ring and the live-region role (danger = alert, the others status). Default neutral. */
  tone?: Tone2 | undefined;
  /** The title (strong, one line of weight). */
  title: ReactNode;
  /** The heading element of the title. Default h2. */
  titleAs?: 'h2' | 'h3' | 'h4' | undefined;
  /** The one sentence. */
  description?: ReactNode | undefined;
  /** Placed right after the sentence on the same line (e.g. an info button that holds the long explanation). */
  descriptionEnd?: ReactNode | undefined;
  /** The action row (Buttons sm). By default beside the sentence when it fits, below it otherwise. */
  actions?: ReactNode | undefined;
  /** start (default): the actions flow after the sentence, left aligned. end: the actions take their own row at the end. */
  actionsAlign?: 'start' | 'end' | undefined;
  /** Shows the dismiss button at the top right. The card does not hide itself; remove it in onDismiss. */
  dismissible?: boolean | undefined;
  /** aria-label of the dismiss button. Supply it whenever dismissible. */
  dismissLabel?: string | undefined;
  onDismiss?: (() => void) | undefined;
}

/**
 * Notice card for the stack above a composer or a page: a strong title, one sentence, optional dismiss and actions.
 * It tells; it never blocks. Danger announces as an alert, the other tones as status.
 */
export function NoticeCard({
  tone, title, titleAs: Heading = 'h2', description, descriptionEnd, actions, actionsAlign, dismissible = false, dismissLabel, onDismiss,
  className, children, ...props
}: NoticeCardProps) {
  const t: Tone2 = tone ?? 'neutral';
  const headingId = useId();
  const hasMain = description != null || descriptionEnd != null || (actions != null && actionsAlign !== 'end');
  return (
    <div role={t === 'danger' ? 'alert' : 'status'} aria-labelledby={headingId} data-slot="notice-card" data-tone={t}
      className={cn(noticeCardVariants({ tone: t }), className)} {...props}>
      <div data-slot="notice-card-head" className={noticeHead}>
        <Heading id={headingId} data-slot="notice-card-title" className={noticeTitle}>{title}</Heading>
        {dismissible && (
          <span data-slot="notice-card-dismiss-box" className={noticeDismissBox}>
            <IconButton data-slot="notice-card-dismiss" size="xs" variant="ghost" label={dismissLabel as string} onClick={() => onDismiss?.()}><X aria-hidden /></IconButton>
          </span>
        )}
      </div>
      {hasMain && (
        <div data-slot="notice-card-main" className={noticeMain}>
          {(description != null || descriptionEnd != null) && (
            <div data-slot="notice-card-text" className={noticeText}>
              {description != null && <p data-slot="notice-card-description" className={noticeDescription}>{description}</p>}
              {descriptionEnd}
            </div>
          )}
          {actions != null && actionsAlign !== 'end' && <div data-slot="notice-card-actions" className={noticeActions()}>{actions}</div>}
        </div>
      )}
      {children}
      {actions != null && actionsAlign === 'end' && <div data-slot="notice-card-actions" className={noticeActions({ align: 'end' })}>{actions}</div>}
    </div>
  );
}
