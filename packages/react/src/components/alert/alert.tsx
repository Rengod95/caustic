'use client';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from '../../icons/index.ts';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { Button } from '../button/button.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { ToneScopeContext } from '../../lib/tone-scope.ts';
import { alertBody, alertIcon, alertVariants } from './alert.variants.ts';

/** One tone-matched action button rendered by the alert. */
export interface AlertAction {
  label: ReactNode;
  onClick?: (() => void) | undefined;
  /** Renders the button as a link. */
  href?: string | undefined;
  /** The main call to action (e.g. Upgrade): the tone solid button. Others (e.g. Learn more) are the tone soft button. */
  primary?: boolean | undefined;
}

export interface AlertProps extends ComponentProps<'div'> {
  /** Status; also selects the default icon and the live-region role (danger = alert). */
  tone?: Tone2 | undefined;
  /**
   * outline (default) = the surface with the status edge, text ink and the status icon; subtle = the status wash fill with
   * the status text and a 1px status edge; soft = the same wash without the edge. Subtle and soft put soft buttons inside.
   */
  variant?: 'outline' | 'subtle' | 'soft' | undefined;
  /** Height, padding, type and icon. inline: xs 32 · sm 40 · md 44 (default) · lg 48. page: xs 32 · sm 40 · md 48 · lg 48 with larger type. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | undefined;
  /** inline (default) = the card / form notice (rounded box with the edge all round); page = a strip across the region (no radius, bottom edge only, the former Banner); line = one result or problem line with no box (icon and status text only; variant does not apply). */
  layout?: 'inline' | 'page' | 'line' | undefined;
  /** Replaces the default tone icon. */
  icon?: ReactNode | undefined;
  /**
   * One or two actions drawn by the alert in its tone, so they sit in the alert's colour: the primary one is the tone
   * solid button, the others the tone soft button. Button xs.
   */
  actions?: AlertAction[] | undefined;
  /**
   * Free action content (any node, e.g. a Button xs), rendered after actions. A Button or IconButton in it without its own
   * tone takes the alert tone (soft unless it sets a variant).
   */
  action?: ReactNode | undefined;
  /** Shows the dismiss button. The alert does not hide itself; remove it in onDismiss. */
  dismissible?: boolean | undefined;
  /** aria-label of the dismiss button; supply it whenever dismissible (no built-in text). */
  dismissLabel?: string | undefined;
  onDismiss?: (() => void) | undefined;
}

const defaultIcon: Record<Tone2, ReactNode> = { neutral: <Info />, info: <Info />, success: <CircleCheck />, warning: <TriangleAlert />, danger: <CircleAlert /> };

/**
 * Notice in two layouts: inline inside a card, panel or form, or page spanning the whole region.
 * Danger announces as an alert, the other tones as status.
 */
export function Alert({
  tone, variant, size, layout, icon, actions, action, dismissible = false, dismissLabel, onDismiss,
  className, children, ...props
}: AlertProps) {
  const t: Tone2 = tone ?? 'info';
  const l = layout ?? 'inline';
  const v = l === 'line' ? 'outline' : variant ?? 'outline';
  const hasActions = (actions?.length ?? 0) > 0;
  const hasAction = action != null || hasActions;
  return (
    <div
      role={t === 'danger' ? 'alert' : 'status'} data-slot="alert" data-tone={t} data-variant={v} data-layout={l}
      className={cn(alertVariants({ tone: t, variant: v, layout: l, size, trailing: hasAction || dismissible, dismissible }), className)}
      {...props}
    >
      {/* Controls inside (free action, links in the message, dismiss) take the alert tone unless they set their own (lib/tone-scope.ts) */}
      <ToneScopeContext value={{ tone: t, variant: v }}>
      <span data-slot="alert-icon" aria-hidden="true" className={cn(alertIcon({ tone: t, variant: v, size }))}>{/* zero-width space: gives the box a text baseline (alertIcon) */}{'\u200B'}{icon ?? defaultIcon[t]}</span>
      <div data-slot="alert-body" className={alertBody({ layout: l })}>{children}</div>
      {hasAction && (
        <div data-slot="alert-action" className="flex flex-none items-center gap-6">
          {actions?.map((a, i) => {
            // Tone-matched: primary = tone solid, the rest tone soft.
            const tv = { tone: t, variant: a.primary ? 'solid' as const : 'soft' as const };
            return a.href != null
              ? <Button key={i} asChild size="xs" {...tv}><a href={a.href} onClick={a.onClick}>{a.label}</a></Button>
              : <Button key={i} size="xs" {...tv} onClick={a.onClick}>{a.label}</Button>;
          })}
          {action}
        </div>
      )}
      {/* label is required by IconButton's type; when the consumer omits it the aria-label attribute is simply absent (no English fallback). */}
      {dismissible && <IconButton data-slot="alert-dismiss" size="xs" label={dismissLabel as string} onClick={() => onDismiss?.()}><X /></IconButton>}
      </ToneScopeContext>
    </div>
  );
}
