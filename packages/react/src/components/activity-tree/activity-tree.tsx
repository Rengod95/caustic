'use client';
import { CallArrow, ChevronDown, Circle, CircleAlert, CircleCheck, CircleHelp, Minus } from '../../icons/index.ts';
import { useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { DotOrb } from '../../effects/dot-orb.tsx';
import { useFlip } from '../../hooks/use-flip.ts';
import { cn } from '../../lib/cn.ts';
import { shadow2Class, type BlockRadius2, type Gap2, type Shadow2, type Size2, type Tone2 } from '../../lib/common-props.ts';
import {
  activityCallGlyphVariants, activityCallVariants, activityChevronVariants, activityLabelVariants, activityListVariants, activityOrbVariants,
  activityStepGlyphVariants, activityStepVariants, activityToggleVariants, activityTreeVariants,
  toBlockRadius2, toShadow2, toTone2, toVariant2, type ActivityVariant, type LegacyRadius, type LegacyShadow, type LegacyTone, type LegacyVariant,
} from './activity-tree.variants.ts';

/** The row sizes: the tree has no xl step. */
type RowSize = Exclude<Size2, 'xl'>;

export interface ActivityNode {
  id: string;
  kind: 'step' | 'call';
  /** Step text, or call "name · argument". */
  label: ReactNode;
  /** End text: duration, "step 3", a count or "running". */
  meta?: ReactNode;
  /** Steps only. */
  status?: 'done' | 'active' | 'failed' | 'pending' | 'skipped';
  /** Steps only: the step folds the calls that follow it (up to the next step); its label becomes a toggle button. */
  collapsible?: boolean;
  /** Steps only, with collapsible: starts open (default true). */
  defaultOpen?: boolean;
  /** Steps only, with collapsible: called with the new open state. */
  onOpenChange?: (open: boolean) => void;
  /** Calls only: the call is in flight. Its meta stays static; only the active step's orb moves. */
  running?: boolean;
  /** Calls only: the call failed; danger glyph and meta. */
  failed?: boolean;
  /** Calls only: the call matches no step; it stays in run order with the other calls, marked by the help glyph. */
  unassigned?: boolean;
}

export interface ActivityTreeProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** In run order; calls follow the step they belong to, an unassigned call sits where it ran. */
  nodes: ActivityNode[];
  /** Shows the worker line. */
  worker?: { name: ReactNode; meta?: ReactNode };
  /** Hidden status word before a failed step or call. */
  failedLabel?: string;
  /** Hidden status word before a pending step. */
  pendingLabel?: string;
  /** Hidden status word before a skipped step. */
  skippedLabel?: string;
  /** Drops the box whatever variant says (same as ghost), for use inside a well or panel that already draws one. */
  bare?: boolean;
  'aria-label'?: string;
  /** Space between the rows: auto (the default) keeps them flush; a token sets none 0, xs 4, sm 8, md 12, lg 16, xl 24. */
  gap?: Gap2;
  /** Colour of the box and of the call glyphs. neutral is grey; a status tone takes its wash (soft, subtle) or edge (outline). */
  tone?: Tone2 | LegacyTone;
  /** Box emphasis: ghost (default) is the bare tree; soft, subtle and outline draw the box. */
  variant?: ActivityVariant | LegacyVariant;
  /** Corner radius of the box (md by default). */
  radius?: BlockRadius2 | LegacyRadius;
  /** Row height and type: xs, sm, md (default) or lg. */
  size?: RowSize;
  /** @deprecated 1.0 value, removed in phase 5. Not in the spec: the box is not floating. */
  shadow?: Shadow2 | LegacyShadow;
}

const metaClass = 'text-caption tabular-nums text-text-tertiary';

/** The plan as a tree with tool calls attached to the step that made them. Read-only. */
export function ActivityTree({
  nodes, worker, failedLabel = 'Failed', pendingLabel = 'Pending', skippedLabel = 'Skipped', gap, tone, variant, radius, shadow, size, bare = false, className, 'aria-label': ariaLabel = 'Agent activity', ...props
}: ActivityTreeProps) {
  const busy = nodes.some(n => n.kind === 'step' && n.status === 'active');
  const boxShadow = toShadow2(shadow);
  const boxTone = toTone2(tone) ?? 'neutral';
  const listRef = useRef<HTMLUListElement>(null);
  // Rows of the first paint stay still; a row or the worker line that appears later rises in.
  const [firstPaint] = useState(() => new Set(nodes.map(n => n.id)));
  const [workerAtMount] = useState(() => worker != null);
  // A row that appears or disappears slides the rows around it.
  useFlip(listRef, '[data-node-id]', 'nodeId');
  // Steps the reader folded (or that start folded); a collapsible step is open unless it is here.
  const [folded, setFolded] = useState(() => new Set(nodes.filter(n => n.kind === 'step' && n.collapsible && n.defaultOpen === false).map(n => n.id)));
  const toggle = (n: ActivityNode) => {
    const open = folded.has(n.id);
    setFolded(prev => { const next = new Set(prev); if (open) next.delete(n.id); else next.add(n.id); return next; });
    n.onOpenChange?.(open);
  };
  // Calls follow the step they belong to; an unassigned call matches no step and stays visible.
  let owner: ActivityNode | undefined;
  return (
    <div
      data-slot="activity-tree" aria-label={ariaLabel} aria-busy={busy || undefined}
      className={cn(activityTreeVariants({ variant: bare ? 'ghost' : toVariant2(variant), tone: boxTone, radius: toBlockRadius2(radius) }), boxShadow && boxShadow !== 'none' && shadow2Class[boxShadow], className)}
      {...props}
    >
      <ul ref={listRef} data-slot="activity-tree-list" role="list" className={activityListVariants({ gap })}>
        {nodes.map(n => {
          if (n.kind === 'step') owner = n;
          else if (!n.unassigned && owner?.collapsible && folded.has(owner.id)) return null;
          const rise = !firstPaint.has(n.id);
          if (n.kind === 'step') {
            const status = n.status ?? 'done';
            const active = status === 'active';
            const failed = status === 'failed';
            const quiet = status === 'pending' || status === 'skipped';
            const open = !folded.has(n.id);
            const word = failed ? failedLabel : status === 'pending' ? pendingLabel : status === 'skipped' ? skippedLabel : undefined;
            const label = <span data-slot="activity-tree-label" className={activityLabelVariants({ status })}>{word && <span className="sr-only">{word}: </span>}{n.label}</span>;
            return (
              <li key={n.id} data-node-id={n.id} data-slot="activity-tree-step" data-status={status} className={activityStepVariants({ size, rise })}>
                {active
                  ? <span data-slot="activity-tree-orb" aria-hidden className={activityOrbVariants()}><DotOrb state="working" tone="ink" kind="progress" size={12} /></span>
                  : <span data-slot="activity-tree-step-glyph" aria-hidden className={activityStepGlyphVariants({ state: failed ? 'failed' : quiet ? 'quiet' : 'done' })}>{failed ? <CircleAlert /> : status === 'pending' ? <Circle /> : status === 'skipped' ? <Minus /> : <CircleCheck />}</span>}
                {n.collapsible
                  ? <button type="button" data-slot="activity-tree-toggle" aria-expanded={open} className={activityToggleVariants()} onClick={() => toggle(n)}>{label}<ChevronDown aria-hidden className={activityChevronVariants({ open })} /></button>
                  : label}
                {n.meta != null && <span data-slot="activity-tree-meta" className={cn(metaClass, failed && 'text-danger-text')}>{n.meta}</span>}
              </li>
            );
          }
          const glyph = <span data-slot="activity-tree-call-glyph" aria-hidden className={cn(activityCallGlyphVariants({ tone: boxTone, failed: n.failed }))}>{n.failed ? <CircleAlert /> : n.unassigned ? <CircleHelp /> : <CallArrow />}</span>;
          const name = <span data-slot="activity-tree-name" className="font-mono text-code-sm text-text-secondary"><span className="sr-only">{n.failed ? `Tool call ${failedLabel.toLowerCase()}` : 'Tool call'}: </span>{n.label}</span>;
          const meta = n.meta != null && <span data-slot="activity-tree-meta" className={cn(metaClass, n.failed && 'text-danger-text')}>{n.meta}</span>;
          // An unassigned call is the same row as any call, in run order (owner 2026-10-27); only its slot and glyph differ.
          return n.unassigned
            ? <li key={n.id} data-node-id={n.id} data-slot="activity-tree-unassigned" data-depth={1} className={activityCallVariants({ size, rise })}>{glyph}{name}{meta}</li>
            : <li key={n.id} data-node-id={n.id} data-slot="activity-tree-call" data-depth={1} className={activityCallVariants({ size, rise })}>{glyph}{name}{meta}</li>;
        })}
      </ul>
      {worker && (
        <div data-slot="activity-tree-worker" className={cn('flex items-center gap-8 rounded-md bg-bg-sunken px-10 py-8 text-small font-normal text-text', !workerAtMount && 'animate-rise')}>
          <span data-slot="activity-tree-worker-orb" aria-hidden className="inline-flex flex-none"><DotOrb state="working" tone="ink" kind="progress" size={12} live={busy} /></span>
          <b data-slot="activity-tree-worker-name" className="font-medium">{worker.name}</b>
          {worker.meta != null && <span data-slot="activity-tree-worker-meta" className={cn('ml-auto', metaClass)}>{worker.meta}</span>}
        </div>
      )}
    </div>
  );
}
