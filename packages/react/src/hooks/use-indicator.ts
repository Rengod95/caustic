import { useLayoutEffect, useState, type RefObject } from 'react';

export interface IndicatorBox {
  x: number;
  y: number;
  w: number;
  h: number;
  r: string;
}

/**
 * The box of the selected child in the container's padding-box coordinates (physical, so RTL needs nothing extra),
 * in whole pixels to match how the browser snaps the painted edge. Null until the first measure: render the thumb
 * only when it is not null, so it never slides in on mount. `_key` is the selection. The hook does not read it: the owner
 * re-renders when the selection changes, and the layout pass after that commit measures the new box.
 */
export function useIndicator(
  root: RefObject<HTMLElement | null>,
  items: string,
  selected: string,
  _key: unknown,
): IndicatorBox | null {
  const [box, setBox] = useState<IndicatorBox | null>(null);
  // No dependency list: this runs after every commit of the owner, so the box follows a new selection in the same layout
  // pass that renders it. The observer is rebuilt on each pass, which also observes items mounted since the last one.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const measure = () => {
      const sel = el.querySelector<HTMLElement>(selected);
      if (!sel) {
        setBox(null);
        return;
      }
      const c = el.getBoundingClientRect(),
        s = sel.getBoundingClientRect();
      const x = Math.round(s.left - c.left - el.clientLeft),
        y = Math.round(s.top - c.top - el.clientTop);
      const next: IndicatorBox = {
        x,
        y,
        w: Math.round(s.right - c.left - el.clientLeft) - x,
        h: Math.round(s.bottom - c.top - el.clientTop) - y,
        r: getComputedStyle(sel).borderTopLeftRadius,
      };
      setBox((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.w === next.w &&
        prev.h === next.h &&
        prev.r === next.r
          ? prev
          : next,
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.querySelectorAll(items).forEach((n) => ro.observe(n));
    return () => ro.disconnect();
  });
  return box;
}
