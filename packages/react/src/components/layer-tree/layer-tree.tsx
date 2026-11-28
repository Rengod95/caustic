'use client';
import { Check, ChevronRight, Eye, EyeOff, Lock, LockOpen } from '../../icons/index.ts';
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
  type JSX,
} from 'react';
import { flushSync } from 'react-dom';
import { cn } from '../../lib/cn.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { useFlip } from '../../hooks/use-flip.ts';
import type { BlockRadius, Size, Variant } from '../../lib/common-props.ts';
import {
  layerTreeCaptionVariants,
  layerTreeChevronVariants,
  layerTreeCheckVariants,
  layerTreeDropVariants,
  layerTreeEndVariants,
  layerTreeGhostIconVariants,
  layerTreeGhostVariants,
  layerTreeIconVariants,
  layerTreeLabelVariants,
  layerTreeMarkVariants,
  layerTreeRowRadiusVariants,
  layerTreeRowVariants,
  layerTreeTagVariants,
  layerTreeLockVariants,
  layerTreeTwistyVariants,
  layerTreeVisibilityVariants,
  layerTreeVariants,
} from './layer-tree.variants.ts';
import { cssVars } from '../../lib/css-vars.ts';

export type LayerDropPosition = 'before' | 'after' | 'inside';
export interface LayerTreeMoveEvent {
  ids: string[];
  targetId: string;
  position: LayerDropPosition;
}

/** Structured live-region event; `names` are layer names in tree order and its length is the count. */
export type LayerTreeAnnouncement =
  | {
      type: 'selected' | 'expanded' | 'collapsed' | 'hid' | 'showed' | 'locked' | 'unlocked';
      names: string[];
    }
  | { type: 'moved'; names: string[]; position: LayerDropPosition; target: string }
  | { type: 'cancelled' };

export interface LayerTreeStateLabels {
  hidden: string;
  locked: string;
  agent: string;
}

export interface LayerTreeItemProps extends Omit<ComponentProps<'div'>, 'children' | 'content'> {
  /** Stable identity (selection, expansion, moves); rendered as data-item-id. */
  itemId: string;
  /** Zero-based nesting depth; aria-level is depth + 1. */
  depth?: number;
  /** The layer name. */
  label: ReactNode;
  /** Kind glyph. */
  icon?: ReactNode;
  /** The layer has children (rendered or not): shows a twisty and aria-expanded. */
  expandable?: boolean;
  /** Seeds the expanded set when the tree has no defaultExpanded; the tree-level set is the source of truth afterwards. */
  open?: boolean;
  /** State hook for fixtures; normally derived from the tree-level selection. */
  selected?: boolean;
  /** Selected but not the primary selection (neutral.pressed with the check, secondary text instead of primary). */
  secondary?: boolean;
  /** The layer is hidden on the canvas. */
  invisible?: boolean;
  /** The layer is locked. */
  locked?: boolean;
  /** A main component: component tint. */
  component?: boolean;
  /** Shows the agent mark. */
  agent?: boolean;
  /** Type tag, for example "Instance". */
  tag?: ReactNode;
  /** Layout summary in the end cluster, for example "auto, 12". */
  caption?: ReactNode;
  /** Extra trailing content before the built-in toggles. */
  end?: ReactNode;
  /** Drop target hook. Normally set internally while dragging. */
  drop?: LayerDropPosition;
}

/**
 * Container-level props (on the tree): size (row height and type), variant (the drop-inside row look), radius (row shape),
 * indent (the depth step), the live-region and toggle labels, selection, expansion and the move, visibility and lock handlers.
 * Row-level props live on LayerTreeItem: itemId, depth, label, icon, expandable, open, selected, secondary, invisible, locked,
 * component, agent, tag, caption, end and drop.
 */
export interface LayerTreeProps extends Omit<
  ComponentProps<'div'>,
  'defaultValue' | 'value' | 'children'
> {
  /** Emphasis of the drop-inside row: soft (default), solid, subtle, outline or ghost. */
  variant?: Variant | undefined;
  /** Corner radius of the rows (hover, selection and drop shapes). Unset keeps sm. */
  radius?: BlockRadius | undefined;
  /** Row height and type step: xs, sm, md (default) and lg. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** Depth step of the nested rows: sm 10px, md 14px (default), lg 18px. */
  indent?: 'sm' | 'md' | 'lg' | undefined;
  /** Accessible name of the tree. */
  'aria-label': string;
  /** Builds the live-region text from an event. */
  announce: (event: LayerTreeAnnouncement) => string;
  /** aria-label of the visibility toggle; required with onVisibilityChange. */
  visibilityLabel?: ((name: string, hidden: boolean) => string) | undefined;
  /** aria-label of the lock toggle; required with onLockChange. */
  lockLabel?: ((name: string, locked: boolean) => string) | undefined;
  /** Words of the hidden row description; required when a row can be invisible, locked or agent-marked. */
  stateLabels?: LayerTreeStateLabels | undefined;
  /** Controlled selection: the last id is the primary selection (it reads primary text). */
  value?: string[];
  defaultValue?: string[];
  /** Controlled set of expanded row ids. */
  expanded?: string[];
  /** Uncontrolled initial expanded ids. Defaults to the rows that have open set. */
  defaultExpanded?: string[];
  /** Name of the layer being dragged; renders the ghost. Normally set internally during a drag. */
  dragLabel?: string;
  /** Glyph in the ghost for a dragLabel set from outside. */
  dragIcon?: ReactNode;
  onValueChange?: (ids: string[]) => void;
  onExpandedChange?: (ids: string[]) => void;
  onMove?: (event: LayerTreeMoveEvent) => void;
  onVisibilityChange?: (event: { id: string; hidden: boolean }) => void;
  onLockChange?: (event: { id: string; locked: boolean }) => void;
  /** The LayerTreeItem rows that are visible (ancestors expanded). */
  children?: ReactNode;
}

interface RowInfo {
  id: string;
  depth: number;
  text: string;
  expandable: boolean;
  invisible: boolean;
  locked: boolean;
  icon: ReactNode;
  pos: number;
  size: number;
  parent: number;
}
type Drop = { id: string; position: LayerDropPosition };
interface Drag {
  ids: string[];
  label: string;
  icon: ReactNode;
  x: number;
  y: number;
  drop: Drop | null;
}

interface Ctx {
  info: Map<string, RowInfo>;
  selected: Set<string>;
  primary: string | undefined;
  expanded: Set<string>;
  tabId: string | undefined;
  drop: Drop | null;
  hasVisibility: boolean;
  hasLock: boolean;
  /** The first row hosts the live region: a tree may only own treeitems, so the region lives inside one. */
  statusHost: string | undefined;
  message: string;
  visibilityLabel: LayerTreeProps['visibilityLabel'];
  lockLabel: LayerTreeProps['lockLabel'];
  stateLabels: LayerTreeProps['stateLabels'];
  /** Common props the rows read: drop emphasis, row size and radius. */
  variant: Variant | undefined;
  size: Exclude<Size, 'xl'> | undefined;
  radius: BlockRadius | undefined;
  /** False until the tree's first commit: rows that mount later are new and rise. */
  settled: RefObject<boolean>;
  /** True for the commit of a keyboard expand or collapse: no slide and no chevron turn. */
  keys: boolean;
  /** A drag is in progress: rows that mount now (a branch opened by hover) do not rise. */
  dragging: boolean;
  setFocus: (id: string) => void;
  click: (e: MouseEvent<HTMLElement>, id: string) => void;
  toggleExpanded: (id: string) => void;
  toggleVisibility: (id: string) => void;
  toggleLock: (id: string) => void;
  pointerDown: (e: PointerEvent<HTMLElement>, id: string) => void;
  pointerMove: (e: PointerEvent<HTMLElement>) => void;
  pointerUp: (e: PointerEvent<HTMLElement>) => void;
  pointerCancel: (e: PointerEvent<HTMLElement>) => void;
}
/** The handlers the context carries. Their identity never changes: each calls the handler of the latest commit (see LayerTree). */
type Handlers = Pick<
  Ctx,
  | 'click'
  | 'toggleExpanded'
  | 'toggleVisibility'
  | 'toggleLock'
  | 'pointerDown'
  | 'pointerMove'
  | 'pointerUp'
  | 'pointerCancel'
>;
const TreeContext = createContext<Ctx | null>(null);

const textOf = (label: ReactNode, id: string) => (typeof label === 'string' ? label : id);
const sameIds = (a: string[], b: string[]) =>
  a.length === b.length && a.every((x, i) => x === b[i]);
const altMoveDirection = (key: string): 'up' | 'down' | 'in' | 'out' | undefined => {
  switch (key) {
    case 'ArrowUp':
      return 'up';
    case 'ArrowDown':
      return 'down';
    case 'ArrowRight':
      return 'in';
    case 'ArrowLeft':
      return 'out';
    default:
      return undefined;
  }
};

/**
 * The layer panel: a flat ARIA tree of the canvas objects with expansion, single and multiple selection,
 * visibility and lock, and a drop indicator. The consumer owns the data and applies the reported moves.
 */
export function LayerTree({
  announce,
  visibilityLabel,
  lockLabel,
  stateLabels,
  value,
  defaultValue,
  expanded: expandedProp,
  defaultExpanded,
  dragLabel,
  dragIcon,
  onValueChange,
  onExpandedChange,
  onMove,
  onVisibilityChange,
  onLockChange,
  variant,
  radius,
  size,
  indent,
  className,
  style,
  children,
  onKeyDown,
  ...props
}: LayerTreeProps): JSX.Element {
  const root = useRef<HTMLDivElement>(null);
  const nodes = useMemo(
    () =>
      Children.toArray(children).filter((c): c is ReactElement<LayerTreeItemProps> =>
        isValidElement(c),
      ),
    [children],
  );

  const [sel, setSel] = useControllableState<string[]>({
    value,
    defaultValue: defaultValue ?? [],
    onChange: onValueChange,
  });
  const [open, setOpen] = useControllableState<string[]>({
    value: expandedProp,
    defaultValue: defaultExpanded ?? nodes.filter((n) => n.props.open).map((n) => n.props.itemId),
    onChange: onExpandedChange,
  });
  const [focusId, setFocusId] = useState<string | undefined>();
  const [message, setMessage] = useState('');
  const [drag, setDrag] = useState<Drag | null>(null);
  const anchor = useRef<string | undefined>(undefined);
  const toggleMode = useRef(false);
  const typed = useRef({ text: '', timer: 0 });
  // Keyboard expand and collapse are instant (no slide, no chevron turn): `keys` is set for the one commit the keyboard makes.
  const [keys, setKeys] = useState(false);
  const settled = useRef(false);
  // Rows below an expanded or collapsed branch slide to their new place. Off while a drag is in progress and for keyboard moves.
  useFlip(root, '[data-slot="layer-tree-row"]', 'itemId', !drag && !keys);
  useLayoutEffect(() => {
    settled.current = true;
  }, []);
  // Runs a keyboard change in a commit of its own: flushSync commits it with `keys` set, then `keys` is cleared before the paint.
  const instantly = (change: () => void) => {
    flushSync(() => {
      setKeys(true);
      change();
    });
    setKeys(false);
  };

  // Row model: depth, siblings, parent. Memoized on the children, so the context value keeps its identity between renders.
  const rows = useMemo(() => {
    const out: RowInfo[] = [];
    // Open ancestors, innermost last: the row index and its depth.
    const parents: { index: number; depth: number }[] = [];
    const counts = new Map<string, number>();
    nodes.forEach((n, i) => {
      const p = n.props;
      const depth = p.depth ?? 0;
      let top = parents.at(-1);
      while (top && top.depth >= depth) {
        parents.pop();
        top = parents.at(-1);
      }
      const parent = top ? top.index : -1;
      const key = `${parent}:${depth}`;
      const pos = (counts.get(key) ?? 0) + 1;
      counts.set(key, pos);
      out.push({
        id: p.itemId,
        depth,
        text: textOf(p.label, p.itemId),
        expandable: !!p.expandable,
        invisible: !!p.invisible,
        locked: !!p.locked,
        icon: p.icon,
        pos,
        size: 0,
        parent,
      });
      parents.push({ index: i, depth });
    });
    const sizes = new Map<string, number>();
    for (const r of out) {
      const key = `${r.parent}:${r.depth}`;
      sizes.set(key, (sizes.get(key) ?? 0) + 1);
    }
    for (const r of out) {
      const siblings = sizes.get(`${r.parent}:${r.depth}`);
      if (siblings === undefined) throw new Error('LayerTree: a row has no sibling count');
      r.size = siblings;
    }
    return out;
  }, [nodes]);
  const info = useMemo(() => new Map(rows.map((r) => [r.id, r])), [rows]);
  const indexOf = (id: string) => rows.findIndex((r) => r.id === id);
  const selected = useMemo(() => new Set(sel), [sel]);
  const primary = sel.length ? sel[sel.length - 1] : undefined;
  const expanded = useMemo(() => new Set(open), [open]);
  const tabId = [focusId, primary, rows[0]?.id].find((id) => id !== undefined && info.has(id));

  const orderedSelection = () => rows.filter((r) => selected.has(r.id)).map((r) => r.id);
  const label = (id: string) => info.get(id)?.text ?? id;
  const say = (event: LayerTreeAnnouncement) => setMessage(announce(event));

  const focusRow = (id: string) => {
    setFocusId(id);
    root.current?.querySelector<HTMLElement>(`[data-item-id="${CSS.escape(id)}"]`)?.focus();
  };

  // ── selection
  const announceSelection = (next: string[]) => say({ type: 'selected', names: next.map(label) });
  const select = (next: string[]) => {
    if (sameIds(next, sel)) return;
    setSel(next);
    announceSelection(next);
  };
  const selectOnly = (id: string) => {
    anchor.current = id;
    select([id]);
  };
  const toggleIn = (id: string) => {
    anchor.current = id;
    select(selected.has(id) ? sel.filter((x) => x !== id) : [...sel, id]);
  };
  const rangeTo = (id: string) => {
    const from = indexOf(anchor.current ?? primary ?? id),
      to = indexOf(id);
    if (from < 0 || to < 0) {
      selectOnly(id);
      return;
    }
    const slice = rows.slice(Math.min(from, to), Math.max(from, to) + 1).map((r) => r.id);
    select(from <= to ? slice : slice.toReversed());
  };

  // ── expansion
  const setExpandedIds = (ids: string[]) => setOpen(ids);
  const toggleExpanded = (id: string) => {
    const was = expanded.has(id);
    setExpandedIds(was ? open.filter((x) => x !== id) : [...open, id]);
    say({ type: was ? 'collapsed' : 'expanded', names: [label(id)] });
  };

  // ── visibility and lock
  const toggleVisibility = (id: string) => {
    const hidden = !info.get(id)?.invisible;
    onVisibilityChange?.({ id, hidden });
    say({ type: hidden ? 'hid' : 'showed', names: [label(id)] });
  };
  const toggleLock = (id: string) => {
    const locked = !info.get(id)?.locked;
    onLockChange?.({ id, locked });
    say({ type: locked ? 'locked' : 'unlocked', names: [label(id)] });
  };
  const toggleSelected = (kind: 'visibility' | 'lock') => {
    const ids = orderedSelection();
    const [head] = ids;
    if (head === undefined) return;
    if (kind === 'visibility') {
      ids.forEach((id) => onVisibilityChange?.({ id, hidden: !info.get(id)?.invisible }));
      const hide = !info.get(head)?.invisible;
      say({ type: hide ? 'hid' : 'showed', names: ids.map(label) });
    } else {
      ids.forEach((id) => onLockChange?.({ id, locked: !info.get(id)?.locked }));
      const lock = !info.get(head)?.locked;
      say({ type: lock ? 'locked' : 'unlocked', names: ids.map(label) });
    }
  };

  // ── moves from the keyboard
  // The nearest row at the same depth before (step -1) or after (step 1) row i; -1 when a shallower row comes first.
  const siblingIndex = (i: number, step: 1 | -1) => {
    const row = rows[i];
    if (!row) return -1;
    for (let j = i + step; ; j += step) {
      const other = rows[j];
      if (!other || other.depth < row.depth) return -1;
      if (other.depth === row.depth) return j;
    }
  };
  const previousSibling = (i: number) => siblingIndex(i, -1);
  const nextSibling = (i: number) => siblingIndex(i, 1);
  const moveSelected = (dir: 'up' | 'down' | 'in' | 'out', fallback: string) => {
    const ids = selected.size ? orderedSelection() : [fallback];
    const [firstId] = ids;
    const lastId = ids.at(-1);
    if (firstId === undefined || lastId === undefined) return;
    const first = indexOf(firstId),
      last = indexOf(lastId);
    let target = -1;
    let position: LayerDropPosition = 'before';
    if (dir === 'up') {
      target = previousSibling(first);
      position = 'before';
    } else if (dir === 'down') {
      target = nextSibling(last);
      position = 'after';
    } else if (dir === 'in') {
      target = previousSibling(first);
      position = 'inside';
    } else {
      target = rows[first]?.parent ?? -1;
      position = 'after';
    }
    const t = rows[target];
    if (!t) return;
    onMove?.({ ids, targetId: t.id, position });
    say({ type: 'moved', names: ids.map(label), position, target: t.text });
  };

  // ── keyboard
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const target = e.target;
    if (!(target instanceof Element) || target.closest('button')) return;
    const rowEl = target.closest<HTMLElement>('[role="treeitem"]');
    const id = rowEl?.dataset.itemId;
    if (!id) return;
    const i = indexOf(id);
    const row = rows[i];
    if (!row) return;
    const mod = e.ctrlKey || e.metaKey;
    const key = e.key;
    const consume = () => e.preventDefault();

    if (key === 'Escape') {
      if (drag) {
        consume();
        cancelDrag();
      } else if (sel.length > 1 && primary) {
        consume();
        anchor.current = primary;
        select([primary]);
      }
      return;
    }
    if (e.altKey && !mod && !e.shiftKey) {
      const dir = altMoveDirection(key);
      if (dir) {
        consume();
        moveSelected(dir, id);
      }
      return;
    }
    if (mod && e.shiftKey && (key === 'h' || key === 'H')) {
      consume();
      toggleSelected('visibility');
      return;
    }
    if (mod && e.shiftKey && (key === 'l' || key === 'L')) {
      consume();
      toggleSelected('lock');
      return;
    }
    if (mod && (key === 'a' || key === 'A')) {
      consume();
      anchor.current = rows[0]?.id;
      select(rows.map((r) => r.id));
      return;
    }

    const go = (j: number) => {
      const t = rows[Math.max(0, Math.min(rows.length - 1, j))];
      if (!t) return;
      consume();
      if (e.shiftKey) {
        rangeTo(t.id);
        toggleMode.current = false;
      } else if (mod) toggleMode.current = true;
      else {
        toggleMode.current = false;
        if (sel.length <= 1) selectOnly(t.id);
      }
      focusRow(t.id);
    };
    if (key === 'ArrowDown') {
      go(i + 1);
      return;
    }
    if (key === 'ArrowUp') {
      go(i - 1);
      return;
    }
    if (key === 'Home') {
      go(0);
      return;
    }
    if (key === 'End') {
      go(rows.length - 1);
      return;
    }
    if (key === 'ArrowRight') {
      consume();
      const next = rows[i + 1];
      if (row.expandable && !expanded.has(id)) {
        instantly(() => toggleExpanded(id));
      } else if (row.expandable && next && next.depth > row.depth) focusRow(next.id);
      return;
    }
    if (key === 'ArrowLeft') {
      consume();
      const parentRow = rows[row.parent];
      if (row.expandable && expanded.has(id)) {
        instantly(() => toggleExpanded(id));
      } else if (parentRow) focusRow(parentRow.id);
      return;
    }
    if (key === ' ' || key === 'Enter') {
      consume();
      if (key === ' ' && (mod || toggleMode.current)) toggleIn(id);
      else selectOnly(id);
      toggleMode.current = false;
      return;
    }
    if (key === '*') {
      consume();
      const siblings = rows
        .filter(
          (r) =>
            r.parent === row.parent && r.depth === row.depth && r.expandable && !expanded.has(r.id),
        )
        .map((r) => r.id);
      if (siblings.length)
        instantly(() => {
          setExpandedIds([...open, ...siblings]);
          say({ type: 'expanded', names: siblings.map(label) });
        });
      return;
    }
    if (key.length === 1 && !mod && !e.altKey) {
      window.clearTimeout(typed.current.timer);
      typed.current.text += key.toLowerCase();
      typed.current.timer = window.setTimeout(() => {
        typed.current.text = '';
      }, 600);
      const next = [...rows.slice(i + 1), ...rows.slice(0, i + 1)].find((r) =>
        r.text.toLowerCase().startsWith(typed.current.text),
      );
      if (next) {
        focusRow(next.id);
        if (sel.length <= 1) selectOnly(next.id);
      }
    }
  };

  // ── pointer
  const press = useRef<{
    id: string;
    pid: number;
    x: number;
    y: number;
    active: boolean;
    ids: string[];
    drop: Drop | null;
  } | null>(null);
  const suppressClick = useRef(false);
  const hoverTimer = useRef<{ id: string; timer: number } | null>(null);
  const clearHover = () => {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current.timer);
      hoverTimer.current = null;
    }
  };

  const click = (e: MouseEvent<HTMLElement>, id: string) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setFocusId(id);
    if (e.shiftKey) rangeTo(id);
    else if (e.ctrlKey || e.metaKey) toggleIn(id);
    else selectOnly(id);
  };

  const descendantsOf = (ids: string[]) => {
    const out = new Set(ids);
    for (const id of ids) {
      const i = indexOf(id);
      const row = rows[i];
      if (!row) continue;
      for (let j = i + 1; ; j++) {
        const child = rows[j];
        if (!child || child.depth <= row.depth) break;
        out.add(child.id);
      }
    }
    return out;
  };
  const inPlace = (ids: string[], d: Drop) => {
    const idx = ids.map(indexOf).toSorted((a, b) => a - b);
    const first = idx[0],
      last = idx.at(-1);
    if (first === undefined || last === undefined) return false;
    if (idx.some((x, k) => x !== first + k)) return false;
    const t = indexOf(d.id);
    if (d.position === 'before') return t === last + 1 && rows[t]?.depth === rows[first]?.depth;
    if (d.position === 'after') return t === first - 1 && rows[t]?.depth === rows[first]?.depth;
    return false;
  };

  const pointerDown = (e: PointerEvent<HTMLElement>, id: string) => {
    suppressClick.current = false;
    if (e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey) return;
    const target = e.target;
    if (target instanceof Element && target.closest('button, [data-slot="layer-tree-twisty"]'))
      return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const ids = selected.has(id) ? orderedSelection() : [id];
    press.current = {
      id,
      pid: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      active: false,
      ids,
      drop: null,
    };
  };
  const pointerMove = (e: PointerEvent<HTMLElement>) => {
    const p = press.current;
    if (!p || p.pid !== e.pointerId) return;
    if (!p.active) {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 4) return;
      p.active = true;
    }
    const rootEl = root.current;
    if (!rootEl) throw new Error('LayerTree: the root element is not mounted');
    const box = rootEl.getBoundingClientRect();
    const blocked = descendantsOf(p.ids);
    let drop: Drop | null = null;
    if (
      e.clientX >= box.left &&
      e.clientX <= box.right &&
      e.clientY >= box.top &&
      e.clientY <= box.bottom
    ) {
      const els = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-slot="layer-tree-row"]'));
      const hit = els.find((el) => {
        const b = el.getBoundingClientRect();
        return e.clientY >= b.top && e.clientY <= b.bottom + 1;
      });
      const tid = hit?.dataset.itemId;
      if (hit && tid && !blocked.has(tid)) {
        const b = hit.getBoundingClientRect();
        const f = (e.clientY - b.top) / b.height;
        const expandable = !!info.get(tid)?.expandable;
        const position: LayerDropPosition = expandable
          ? f < 1 / 3
            ? 'before'
            : f > 2 / 3
              ? 'after'
              : 'inside'
          : f < 0.5
            ? 'before'
            : 'after';
        drop = { id: tid, position };
      }
    }
    p.drop = drop;
    const dragged = info.get(p.id);
    setDrag({
      ids: p.ids,
      label: dragged?.text ?? p.id,
      icon: dragged?.icon,
      x: e.clientX - box.left + 12,
      y: e.clientY - box.top + 8,
      drop,
    });
    // Hovering a collapsed branch while dragging opens it after a short delay.
    const branch = drop?.position === 'inside' && !expanded.has(drop.id) ? drop.id : null;
    if (!branch) clearHover();
    else if (hoverTimer.current?.id !== branch) {
      clearHover();
      hoverTimer.current = {
        id: branch,
        timer: window.setTimeout(() => {
          hoverTimer.current = null;
          setOpen((prev) => (prev.includes(branch) ? prev : [...prev, branch]));
        }, 700),
      };
    }
  };
  const endPress = (e: PointerEvent<HTMLElement>) => {
    const p = press.current;
    press.current = null;
    clearHover();
    setDrag(null);
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    return p;
  };
  const pointerUp = (e: PointerEvent<HTMLElement>) => {
    if (press.current?.pid !== e.pointerId) return;
    const p = endPress(e);
    if (!p?.active) return;
    suppressClick.current = true;
    if (!p.drop || inPlace(p.ids, p.drop)) return;
    onMove?.({ ids: p.ids, targetId: p.drop.id, position: p.drop.position });
    say({
      type: 'moved',
      names: p.ids.map(label),
      position: p.drop.position,
      target: label(p.drop.id),
    });
  };
  const pointerCancel = (e: PointerEvent<HTMLElement>) => {
    if (press.current?.pid !== e.pointerId) return;
    endPress(e);
  };
  const cancelDrag = () => {
    press.current = null;
    clearHover();
    setDrag(null);
    suppressClick.current = true;
    say({ type: 'cancelled' });
  };

  // The handlers are read from the latest commit through a ref, so their identity stays the same and the context value can be
  // memoized. The ref is written after each commit and read only inside the handlers, which run after a commit.
  const handlers: Handlers = {
    click,
    toggleExpanded,
    toggleVisibility,
    toggleLock,
    pointerDown,
    pointerMove,
    pointerUp,
    pointerCancel,
  };
  const latest = useRef(handlers);
  useLayoutEffect(() => {
    latest.current = handlers;
  });
  const [stable] = useState<Handlers>(() => ({
    click: (e, id) => latest.current.click(e, id),
    toggleExpanded: (id) => latest.current.toggleExpanded(id),
    toggleVisibility: (id) => latest.current.toggleVisibility(id),
    toggleLock: (id) => latest.current.toggleLock(id),
    pointerDown: (e, id) => latest.current.pointerDown(e, id),
    pointerMove: (e) => latest.current.pointerMove(e),
    pointerUp: (e) => latest.current.pointerUp(e),
    pointerCancel: (e) => latest.current.pointerCancel(e),
  }));
  const activeDrop = drag?.drop ?? null;
  const dragging = drag !== null;
  const hasVisibility = !!onVisibilityChange;
  const hasLock = !!onLockChange;
  const statusHost = rows[0]?.id;
  const ctx = useMemo<Ctx>(
    () => ({
      info,
      selected,
      primary,
      expanded,
      tabId,
      drop: activeDrop,
      hasVisibility,
      hasLock,
      statusHost,
      message,
      visibilityLabel,
      lockLabel,
      stateLabels,
      variant,
      size,
      radius,
      settled,
      keys,
      dragging,
      setFocus: setFocusId,
      ...stable,
    }),
    [
      info,
      selected,
      primary,
      expanded,
      tabId,
      activeDrop,
      hasVisibility,
      hasLock,
      statusHost,
      message,
      visibilityLabel,
      lockLabel,
      stateLabels,
      variant,
      size,
      radius,
      keys,
      dragging,
      stable,
    ],
  );

  const ghostLabel = dragLabel ?? drag?.label;
  const ghostIcon = drag ? drag.icon : dragIcon;
  const rootStyle = drag
    ? { ...style, ...cssVars({ '--ghost-x': `${drag.x}px`, '--ghost-y': `${drag.y}px` }) }
    : style;

  return (
    <TreeContext.Provider value={ctx}>
      <div
        ref={root}
        data-slot="layer-tree"
        role="tree"
        aria-multiselectable="true"
        className={cn(layerTreeVariants({ indent }), className)}
        style={rootStyle}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
        {ghostLabel !== null && ghostLabel !== undefined && (
          <div
            data-slot="layer-tree-ghost"
            aria-hidden
            className={layerTreeGhostVariants({ size })}
          >
            {ghostIcon !== null && ghostIcon !== undefined && (
              <span data-slot="layer-tree-ghost-icon" className={layerTreeGhostIconVariants()}>
                {ghostIcon}
              </span>
            )}
            {ghostLabel}
          </div>
        )}
        {!rows.length && (
          <div data-slot="layer-tree-status" role="status" aria-live="polite" className="sr-only">
            {message}
          </div>
        )}
      </div>
    </TreeContext.Provider>
  );
}

/** One layer row: twisty, kind glyph, name, optional type tag, and the trailing cluster. */
export function LayerTreeItem({
  itemId,
  depth = 0,
  label,
  icon,
  expandable = false,
  open: _open,
  selected: selectedProp,
  secondary: secondaryProp,
  invisible = false,
  locked = false,
  component = false,
  agent = false,
  tag,
  caption,
  end,
  drop: dropProp,
  className,
  style,
  ...props
}: LayerTreeItemProps): JSX.Element {
  const ctx = useContext(TreeContext);
  if (!ctx) throw new Error('LayerTreeItem must be rendered inside a LayerTree');
  const labelId = useId();
  const descId = useId();
  // Decided once, at mount: a row that mounts after the tree settled is new and rises (not during a drag); the rows present at mount do not.
  const [rise] = useState(() => ctx.settled.current && !ctx.dragging);
  const row = ctx.info.get(itemId);
  const isSelected = selectedProp ?? ctx.selected.has(itemId);
  const isSecondary =
    isSelected && (secondaryProp ?? (selectedProp !== undefined ? false : ctx.primary !== itemId));
  const isPrimary = isSelected && !isSecondary;
  const isExpanded = ctx.expanded.has(itemId);
  const dropPos = dropProp ?? (ctx.drop?.id === itemId ? ctx.drop.position : undefined);
  const name = textOf(label, itemId);
  const notes = [
    invisible && ctx.stateLabels?.hidden,
    locked && ctx.stateLabels?.locked,
    agent && ctx.stateLabels?.agent,
  ]
    .filter(Boolean)
    .join(', ');
  const showEnd =
    isSelected ||
    (caption !== null && caption !== undefined) ||
    agent ||
    (end !== null && end !== undefined) ||
    ctx.hasVisibility ||
    ctx.hasLock;
  return (
    <div
      data-slot="layer-tree-row"
      role="treeitem"
      data-item-id={itemId}
      aria-level={depth + 1}
      aria-setsize={row?.size}
      aria-posinset={row?.pos}
      aria-selected={isSelected}
      aria-expanded={expandable ? isExpanded : undefined}
      aria-labelledby={labelId}
      aria-describedby={notes ? descId : undefined}
      tabIndex={ctx.tabId === itemId ? 0 : -1}
      data-selected={isSelected || undefined}
      data-primary={isPrimary || undefined}
      data-secondary={isSecondary || undefined}
      data-hidden={invisible || undefined}
      data-locked={locked || undefined}
      data-component={component || undefined}
      data-drop={dropPos}
      style={{ ...style, ...cssVars({ '--depth': depth }) }}
      className={cn(
        layerTreeRowVariants({ variant: ctx.variant, size: ctx.size, enter: rise }),
        layerTreeRowRadiusVariants({ radius: ctx.radius }),
        className,
      )}
      onFocus={(e) => {
        if (e.target === e.currentTarget) ctx.setFocus(itemId);
      }}
      onClick={(e) => ctx.click(e, itemId)}
      onPointerDown={(e) => ctx.pointerDown(e, itemId)}
      onPointerMove={ctx.pointerMove}
      onPointerUp={ctx.pointerUp}
      onPointerCancel={ctx.pointerCancel}
      {...props}
    >
      <span
        data-slot="layer-tree-twisty"
        aria-hidden
        className={layerTreeTwistyVariants()}
        onClick={
          expandable
            ? (e) => {
                e.stopPropagation();
                ctx.toggleExpanded(itemId);
              }
            : undefined
        }
      >
        {expandable ? (
          <ChevronRight
            className={layerTreeChevronVariants({ open: isExpanded, instant: ctx.keys })}
          />
        ) : null}
      </span>
      {icon !== null && icon !== undefined && (
        <span data-slot="layer-tree-icon" aria-hidden className={layerTreeIconVariants()}>
          {icon}
        </span>
      )}
      <span
        data-slot="layer-tree-label"
        id={labelId}
        aria-disabled={invisible || undefined}
        className={layerTreeLabelVariants()}
      >
        {label}
      </span>
      {tag !== null && tag !== undefined && (
        <span data-slot="layer-tree-tag" className={layerTreeTagVariants()}>
          {tag}
        </span>
      )}
      {showEnd && (
        <div data-slot="layer-tree-end" className={layerTreeEndVariants()}>
          {caption !== null && caption !== undefined && (
            <span data-slot="layer-tree-caption" className={layerTreeCaptionVariants()}>
              {caption}
            </span>
          )}
          {agent && (
            <span data-slot="layer-tree-mark" aria-hidden className={layerTreeMarkVariants()} />
          )}
          {end}
          {isSelected && (
            <span
              data-slot="layer-tree-check"
              aria-hidden="true"
              className={layerTreeCheckVariants()}
            >
              <Check />
            </span>
          )}
          {ctx.hasVisibility && (
            <button
              type="button"
              tabIndex={-1}
              data-slot="layer-tree-visibility"
              aria-label={ctx.visibilityLabel?.(name, invisible)}
              aria-pressed={invisible}
              className={layerTreeVisibilityVariants()}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                ctx.toggleVisibility(itemId);
              }}
            >
              {invisible ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
            </button>
          )}
          {ctx.hasLock && (
            <button
              type="button"
              tabIndex={-1}
              data-slot="layer-tree-lock"
              aria-label={ctx.lockLabel?.(name, locked)}
              aria-pressed={locked}
              className={layerTreeLockVariants()}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                ctx.toggleLock(itemId);
              }}
            >
              {locked ? <Lock aria-hidden /> : <LockOpen aria-hidden />}
            </button>
          )}
        </div>
      )}
      {dropPos && dropPos !== 'inside' && (
        <span
          data-slot="layer-tree-drop-indicator"
          aria-hidden
          data-drop={dropPos}
          className={layerTreeDropVariants()}
        />
      )}
      {notes && (
        <span id={descId} className="sr-only">
          {notes}
        </span>
      )}
      {ctx.statusHost === itemId && (
        <div data-slot="layer-tree-status" role="status" aria-live="polite" className="sr-only">
          {ctx.message}
        </div>
      )}
    </div>
  );
}
