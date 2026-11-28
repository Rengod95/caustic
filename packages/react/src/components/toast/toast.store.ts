import type { ReactNode } from 'react';
import type { ToastTone } from './toast.variants.ts';
import type { Variant } from '../../lib/common-props.ts';

export interface ToastOptions {
  tone?: ToastTone;
  variant?: Exclude<Variant, 'ghost'> | undefined;
  title: ReactNode;
  description?: ReactNode;
  actionLabel?: string;
  /** A custom action element in place of the actionLabel button. */
  action?: ReactNode;
  /** aria-label of a trailing close button; omit for none. */
  dismissLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  /** Milliseconds before auto-dismiss; 0 keeps it until dismissed. Default by tone (toastDuration): 4000, 8000 for warning or an action. */
  duration?: number;
  /** Hidden status word read before the title, e.g. "Failed". */
  statusLabel?: string;
}

export interface ToastItem extends ToastOptions {
  id: number;
  open: boolean;
}

/**
 * The exit time: the CSS exit duration (the duration-swift token, --cs-duration-swift), read from the stylesheet so the store
 * removes a toast when its exit has finished. 180 ms when no stylesheet defines the token.
 */
function exitMs(): number {
  if (typeof document === 'undefined') return 180;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--cs-duration-swift')
    .trim();
  const value = Number.parseFloat(raw);
  const ms = raw.endsWith('s') && !raw.endsWith('ms') ? value * 1000 : value;
  return Number.isFinite(ms) ? ms : 180;
}

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit(next: ToastItem[]) {
  items = next;
  listeners.forEach((l) => l());
}

export const subscribe = (l: () => void): (() => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
export const getSnapshot = (): ToastItem[] => items;
const empty: ToastItem[] = [];
export const getServerSnapshot = (): ToastItem[] => empty;

/** Shows a toast in the mounted Toaster and returns its id. */
export function toast(options: ToastOptions): number {
  const id = nextId++;
  emit([...items, { ...options, id, open: true }]);
  return id;
}

/** The static part of toast: closes one toast (or all of them) with the exit animation. */
export namespace toast {
  export const dismiss = (id?: number): void => {
    const closing = items.filter((i) => i.open && (id === undefined || i.id === id));
    if (!closing.length) return;
    const ids = new Set(closing.map((i) => i.id));
    emit(items.map((i) => (ids.has(i.id) ? { ...i, open: false } : i)));
    closing.forEach((i) => i.onDismiss?.());
    setTimeout(() => emit(items.filter((i) => !ids.has(i.id))), exitMs());
  };
}
