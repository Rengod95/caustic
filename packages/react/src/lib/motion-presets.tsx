'use client';

// Motion presets and thin motion parts. Values come from EASE, DUR, and SHIFT in motion.ts, and nothing overshoots.
// Reduced motion is decided in one place (`isMotionReduced`, `useMotionReduced`): the app setting (`<html data-motion="reduce">`) or the OS setting (prefers-reduced-motion).
// When reduced, parts do not move position, size, or height. They keep a short opacity change (Presence, SwapFade) or switch instantly (Collapse, PresenceItem, flipFrom).

import type { Transition, Variants } from 'motion/react';
import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  AnimatePresence,
  DUR,
  EASE,
  ENTER_BLUR,
  MotionConfig,
  SHIFT,
  motion,
  type Bezier,
} from './motion.ts';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

/** Decides whether to reduce motion from the app setting (`<html data-motion>`) and the OS setting */
export function motionReducedOf(dataMotion: string | undefined, osReduce: boolean): boolean {
  return dataMotion === 'reduce' || osReduce;
}

/** Whether motion is reduced right now. With no window (server render, tests), motion is not reduced */
export function isMotionReduced(): boolean {
  if (typeof document === 'undefined') return false;
  const os =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(REDUCE_QUERY).matches;
  return motionReducedOf(document.documentElement.dataset['motion'], os);
}

/** Calls `onChange` when the reduced-motion value changes (the app setting attribute or the OS setting). Returns the unsubscribe function */
function subscribeMotionReduced(onChange: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  // Test doubles may lack MutationObserver or media query listeners. Skip whichever is missing
  const observer = typeof MutationObserver === 'function' ? new MutationObserver(onChange) : null;
  observer?.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-motion'],
  });
  const media = typeof window.matchMedia === 'function' ? window.matchMedia(REDUCE_QUERY) : null;
  const listening = media !== null && 'addEventListener' in media ? media : null;
  listening?.addEventListener('change', onChange);
  return () => {
    observer?.disconnect();
    listening?.removeEventListener('change', onChange);
  };
}

/** Whether motion is reduced. Re-renders when the app setting or the OS setting changes */
export function useMotionReduced(): boolean {
  return useSyncExternalStore(subscribeMotionReduced, isMotionReduced, () => false);
}

/** App root. All motion parts follow the same reduced-motion value: when reduced, position, size, and layout motion turn off and only opacity remains */
export function MotionRoot(props: { readonly children: ReactNode }): ReactNode {
  const reduced = useMotionReduced();
  return <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{props.children}</MotionConfig>;
}

/** Cubic-bezier string for CSS and the Web Animations API */
export function cssBezier(curve: Bezier): string {
  return `cubic-bezier(${curve.join(', ')})`;
}

// The app zoom is the CSS `zoom` on `<html>`. Measurements such as getBoundingClientRect return zoomed screen px,
// but a px value written to an element's style is multiplied by the zoom again. So a screen-px measurement is divided
// by the element's effective zoom before it is written. offsetHeight and ResizeObserver already give CSS px.

/** The effective CSS zoom at an element. Browsers that do not report it (including test doubles) and invalid values give 1 */
function cssZoomOf(el: Element): number {
  const zoom: unknown = el.currentCSSZoom;
  return typeof zoom === 'number' && Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
}

/** Converts screen px to CSS px under `zoom`. An invalid zoom leaves the value unchanged */
function cssPxOf(screenPx: number, zoom: number): number {
  return Number.isFinite(zoom) && zoom > 0 ? screenPx / zoom : screenPx;
}

function tween(duration: number, ease: Bezier, delay = 0): Transition {
  return { duration, ease: [ease[0], ease[1], ease[2], ease[3]], delay };
}

export type PresetName = 'block' | 'band' | 'screen' | 'fade' | 'pop' | 'panelStart' | 'panelEnd';

/** Variant names: before entering (hidden), visible (shown), exiting (gone) */
export const PRESETS: Readonly<Record<PresetName, Variants>> = {
  // Chat block, card, notice: opacity, rise 6px, blur 4 to 0. On exit: opacity, drift 2px up
  block: {
    hidden: { opacity: 0, y: SHIFT.block, filter: `blur(${String(ENTER_BLUR)}px)` },
    shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: tween(DUR.enter, EASE.enter) },
    gone: {
      opacity: 0,
      y: -SHIFT.exit,
      filter: 'blur(0px)',
      transition: tween(DUR.exit, EASE.exit),
    },
  },
  // Band above the input: rises 8px from below and settles. On exit it drops 4px while fading out
  band: {
    hidden: { opacity: 0, y: SHIFT.screen },
    shown: { opacity: 1, y: 0, transition: tween(DUR.enter, EASE.enter) },
    gone: { opacity: 0, y: SHIFT.screen / 2, transition: tween(DUR.exit, EASE.exit) },
  },
  // Screen change (fade-through): only the new screen rises 8px while entering; the old one disappears at once
  screen: {
    hidden: { opacity: 0, y: SHIFT.screen },
    shown: { opacity: 1, y: 0, transition: tween(DUR.enter, EASE.enter) },
    gone: { opacity: 0, transition: { duration: 0 } },
  },
  fade: {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: tween(DUR.enter, EASE.standard) },
    gone: { opacity: 0, transition: tween(DUR.exit, EASE.exit) },
  },
  // Small floating surface (well, popover-like): scale 0.98, opacity, 4px vertical offset
  pop: {
    hidden: { opacity: 0, scale: 0.98, y: -4 },
    shown: { opacity: 1, scale: 1, y: 0, transition: tween(DUR.enter, EASE.enter) },
    gone: { opacity: 0, scale: 0.98, transition: tween(DUR.exit, EASE.exit) },
  },
  panelStart: {
    hidden: { x: '-100%' },
    shown: { x: 0, transition: tween(DUR.layout, EASE.panel) },
    gone: { x: '-100%', transition: tween(DUR.exitLayout, EASE.exit) },
  },
  panelEnd: {
    hidden: { x: '100%' },
    shown: { x: 0, transition: tween(DUR.layout, EASE.panel) },
    gone: { x: '100%', transition: tween(DUR.exitLayout, EASE.exit) },
  },
};

/** Reduced: opacity only, short */
const REDUCED: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: tween(DUR.micro, EASE.standard) },
  gone: { opacity: 0, transition: tween(DUR.micro, EASE.standard) },
};

export function variantsOf(name: PresetName, reduced: boolean): Variants {
  return reduced ? REDUCED : PRESETS[name];
}

/** Floating surface (menu, listbox): PRESETS.pop for the surface itself, and its items follow in a short stagger (see `surfaceItemVariantsOf`). Reduced: opacity only, no stagger */
export function surfaceVariantsOf(reduced: boolean): Variants {
  if (reduced) return REDUCED;
  return {
    hidden: { opacity: 0, scale: 0.98, y: -4 },
    shown: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { ...tween(DUR.enter, EASE.enter), delayChildren: 0.03, staggerChildren: 0.016 },
    },
    gone: { opacity: 0, scale: 0.98, transition: tween(DUR.exit, EASE.exit) },
  };
}

/** One item of a floating surface: fades in and rises 3px, staggered by the parent's `surfaceVariantsOf`. Give the item no `initial`, `animate` or `exit`; it follows the parent. Reduced: undefined (the item does not animate) */
export function surfaceItemVariantsOf(reduced: boolean): Variants | undefined {
  if (reduced) return undefined;
  return {
    hidden: { opacity: 0, y: 3 },
    shown: { opacity: 1, y: 0, transition: tween(DUR.enter, EASE.enter) },
  };
}

/** One child enters and exits. Keeps the last content in the DOM until the exit finishes */
export function Presence(props: {
  readonly show: boolean;
  readonly variant?: PresetName;
  /** Whether to animate on first render. Default true */
  readonly initial?: boolean;
  readonly className?: string;
  readonly onExited?: () => void;
  readonly children: ReactNode;
}): ReactNode {
  const reduced = useMotionReduced();
  const variants = variantsOf(props.variant ?? 'block', reduced);
  return (
    <AnimatePresence
      initial={props.initial ?? true}
      {...(props.onExited === undefined ? {} : { onExitComplete: props.onExited })}
    >
      {props.show ? (
        <motion.div
          key="presence"
          className={props.className}
          variants={variants}
          initial="hidden"
          animate="shown"
          exit="gone"
        >
          {props.children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Expand and collapse. Animates the real height (0 to auto), and the content fades in 60ms later. After expanding, overflow is released so focus rings are not clipped */
export function Collapse(props: {
  readonly open: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}): ReactNode {
  const reduced = useMotionReduced();
  if (reduced) return props.open ? <div className={props.className}>{props.children}</div> : null;
  return (
    <AnimatePresence initial={false}>
      {props.open ? (
        <motion.div
          key="collapse"
          className={props.className}
          initial={{ height: 0, overflow: 'hidden' }}
          animate={{
            height: 'auto',
            transition: tween(DUR.layout, EASE.panel),
            transitionEnd: { overflow: 'visible' },
          }}
          exit={{ height: 0, overflow: 'hidden', transition: tween(DUR.exitLayout, EASE.standard) }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: tween(DUR.enter, EASE.standard, 0.06) }}
            exit={{ opacity: 0, transition: tween(DUR.exit, EASE.exit) }}
          >
            {props.children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Swaps content in the same spot (for example the current band item or a status line). The outgoing content leaves the layout, and the new content rises 4px while entering. The parent must have `position: relative` */
export function SwapFade(props: {
  readonly swapKey: string;
  readonly className?: string;
  readonly inline?: boolean;
  readonly children: ReactNode;
}): ReactNode {
  const reduced = useMotionReduced();
  const variants: Variants = reduced
    ? REDUCED
    : {
        hidden: { opacity: 0, y: 4 },
        shown: { opacity: 1, y: 0, transition: tween(DUR.enter, EASE.enter) },
        gone: { opacity: 0, y: -SHIFT.exit, transition: tween(DUR.exit, EASE.exit) },
      };
  const shared = {
    className: props.className,
    variants,
    initial: 'hidden',
    animate: 'shown',
    exit: 'gone',
  } as const;
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {props.inline === true ? (
        <motion.span key={props.swapKey} {...shared}>
          {props.children}
        </motion.span>
      ) : (
        <motion.div key={props.swapKey} {...shared}>
          {props.children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** List insert and remove. Children are `PresenceItem`s with a `key`. Items present on first render do not animate */
export function PresenceList(props: { readonly children: ReactNode }): ReactNode {
  return <AnimatePresence initial={false}>{props.children}</AnimatePresence>;
}

/** One list item: on enter, its height opens and it rises; on exit, its height collapses and it fades, so items below move up naturally */
export function PresenceItem(props: {
  readonly className?: string;
  /** Use "li" inside a list (`ul`) */
  readonly as?: 'div' | 'li';
  readonly children: ReactNode;
}): ReactNode {
  const reduced = useMotionReduced();
  const li = props.as === 'li';
  if (reduced)
    return li ? (
      <li className={props.className}>{props.children}</li>
    ) : (
      <div className={props.className}>{props.children}</div>
    );
  const Item = li ? motion.li : motion.div;
  return (
    <Item
      className={props.className}
      initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
      animate={{
        height: 'auto',
        opacity: 1,
        transition: {
          height: tween(DUR.enter, EASE.panel),
          opacity: tween(DUR.enter, EASE.enter, 0.04),
        },
        transitionEnd: { overflow: 'visible' },
      }}
      exit={{
        height: 0,
        opacity: 0,
        overflow: 'hidden',
        transition: {
          height: tween(DUR.exitLayout, EASE.standard),
          opacity: tween(DUR.exit, EASE.exit),
        },
      }}
    >
      {props.children}
    </Item>
  );
}

/**
 * Row insert and remove for a list that keeps its own layout motion (List: its rows are `li`s it measures and reorders, so
 * it cannot wrap them in `PresenceItem`). Same motion as `PresenceItem`: on enter the height opens from 0 while the row fades
 * in; on exit the height closes while it fades out. Returns a stop function. Reduced: enter does nothing and exit calls `onDone` at once
 */
export function playRowPresence(el: HTMLElement, kind: 'enter' | 'exit', onDone?: () => void): () => void {
  if (isMotionReduced() || typeof el.animate !== 'function') {
    onDone?.();
    return () => {};
  }
  const height = `${String(el.offsetHeight)}px`;
  const enter = kind === 'enter';
  const anim = el.animate(
    enter
      ? [
          { height: '0px', opacity: 0, overflow: 'hidden' },
          { height, opacity: 1, overflow: 'hidden' },
        ]
      : [
          { height, opacity: 1, overflow: 'hidden' },
          { height: '0px', opacity: 0, overflow: 'hidden' },
        ],
    {
      duration: (enter ? DUR.enter : DUR.exitLayout) * 1000,
      easing: cssBezier(enter ? EASE.panel : EASE.standard),
      fill: enter ? 'none' : 'forwards',
    },
  );
  if (onDone) anim.onfinish = onDone;
  return () => {
    anim.onfinish = null;
    anim.cancel();
  };
}

/** After a layout change, animates the element from its old position (dx, dy in CSS px) back to its new one using only transform (FLIP). Does nothing when reduced */
export function flipFrom(el: Element, dx: number, dy = 0): Animation | null {
  if ((dx === 0 && dy === 0) || isMotionReduced() || typeof el.animate !== 'function') return null;
  return el.animate(
    [
      { transform: `translate(${String(dx)}px, ${String(dy)}px)` },
      { transform: 'translate(0px, 0px)' },
    ],
    { duration: DUR.layout * 1000, easing: cssBezier(EASE.panel) },
  );
}

/** Screen enter (fade-through) keyframes: opacity and rise 8px */
const SCREEN_ENTER_KEYFRAMES: readonly Keyframe[] = [
  { opacity: 0, transform: `translateY(${String(SHIFT.screen)}px)` },
  { opacity: 1, transform: 'translateY(0px)' },
];

/** Marker attribute on an entering screen. Keeps nested screen transitions (a section inside a stage, a screen inside a tab) from playing twice */
const ENTERING = 'data-screen-enter';

/**
 * Plays the screen-enter animation once on the element. Does nothing when reduced.
 * If an outer screen is already entering, this skips. If inner screens started entering first, their animations are
 * cancelled so only the outer one moves (React runs inner effects first). This way opacity and distance apply once,
 * even in nested transitions.
 */
function enterScreen(el: Element): Animation | null {
  if (isMotionReduced() || typeof el.animate !== 'function') return null;
  const outer = el.parentElement?.closest(`[${ENTERING}]`);
  if (outer !== null && outer !== undefined) return null;
  for (const inner of el.querySelectorAll(`[${ENTERING}]`)) {
    for (const running of inner.getAnimations()) running.cancel();
    inner.removeAttribute(ENTERING);
  }
  el.setAttribute(ENTERING, '');
  const animation = el.animate([...SCREEN_ENTER_KEYFRAMES], {
    duration: DUR.enter * 1000,
    easing: cssBezier(EASE.enter),
  });
  const done = (): void => {
    el.removeAttribute(ENTERING);
  };
  animation.addEventListener('finish', done);
  animation.addEventListener('cancel', done);
  return animation;
}

/**
 * Plays the screen-enter animation on the attached element each time `key` changes (not on first render).
 * `null` means hidden and is not counted: a kept-alive screen that becomes visible again enters.
 */
export function useScreenEnter<E extends Element>(key: string | null): RefObject<E | null> {
  const ref = useRef<E | null>(null);
  const last = useRef<string | null | undefined>(undefined);
  useLayoutEffect(() => {
    const before = last.current;
    last.current = key;
    if (before === undefined || key === null || key === before) return;
    if (ref.current !== null) enterScreen(ref.current);
  }, [key]);
  return ref;
}

/** Content inside fades in with the screen-enter animation each time `swapKey` changes (the old content switches at once). Use it for screen, section, and tab changes */
export function ScreenSwap(props: {
  readonly swapKey: string;
  readonly className?: string;
  readonly children: ReactNode;
}): ReactNode {
  const box = useScreenEnter<HTMLDivElement>(props.swapKey);
  return (
    <div ref={box} className={props.className}>
      {props.children}
    </div>
  );
}

/** Fades elements in once (for panel content swaps). Does nothing when reduced */
export function fadeIn(els: Iterable<Element>): void {
  if (isMotionReduced()) return;
  for (const el of els) {
    if (typeof el.animate !== 'function') continue;
    el.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: DUR.enter * 1000,
      easing: cssBezier(EASE.standard),
    });
  }
}

// ── Transcript row enter ─────────────────────────────────────────────────────────

/** Enter variant for a transcript row. The caller maps each row kind (`TranscriptRow["kind"]`) to one of these values */
export type RowEnter = 'user' | 'reply' | 'quiet' | 'card' | 'foot' | 'divider' | 'compaction';

type EnterTrack = {
  /** Target when `child` is absent: the element itself. Otherwise its pseudo-element (`::before` or `::after`) or the child found by `child` */
  readonly pseudo?: '::before' | '::after';
  readonly child?: string;
  readonly keyframes: readonly Keyframe[];
  readonly duration: number;
  readonly easing: Bezier;
  readonly delay?: number;
};

const rise = (px: number, blur = 0): readonly Keyframe[] => [
  {
    opacity: 0,
    transform: `translateY(${String(px)}px)`,
    ...(blur > 0 ? { filter: `blur(${String(blur)}px)` } : {}),
  },
  { opacity: 1, transform: 'translateY(0px)', ...(blur > 0 ? { filter: 'blur(0px)' } : {}) },
];
const FADE: readonly Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
const DRAW_X: readonly Keyframe[] = [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }];

/** Keyframes per enter variant (ms, curve). Plain values, so tests can check the end values and that nothing overshoots */
export const ROW_ENTER: Readonly<Record<RowEnter, readonly EnterTrack[]>> = {
  // Rises as if it came up from the input: 12px
  user: [{ keyframes: rise(12), duration: 220, easing: EASE.enter }],
  // Comes into focus: 6px rise, blur 4 to 0
  reply: [{ keyframes: rise(SHIFT.block, ENTER_BLUR), duration: 200, easing: EASE.enter }],
  // Quiet: 4px rise
  quiet: [{ keyframes: rise(4), duration: 160, easing: EASE.enter }],
  // Card: focus-in with a deeper blur (6px)
  card: [{ keyframes: rise(SHIFT.block, 6), duration: 240, easing: EASE.enter }],
  // Turn footer: after the reply, late, opacity only
  foot: [{ keyframes: FADE, duration: 160, easing: EASE.standard, delay: 60 }],
  // Change divider: the label fades in; both rules draw outward from the label (the transform origin is set by the stylesheet)
  divider: [
    { child: '.convo-divider', keyframes: FADE, duration: 160, easing: EASE.standard },
    {
      child: '.convo-divider',
      pseudo: '::before',
      keyframes: DRAW_X,
      duration: 280,
      easing: EASE.panel,
    },
    {
      child: '.convo-divider',
      pseudo: '::after',
      keyframes: DRAW_X,
      duration: 280,
      easing: EASE.panel,
    },
  ],
  // Compaction divider: same as the change divider, plus one light sweep across (`.convo-compact-sweep`)
  compaction: [
    { child: '.convo-divider', keyframes: FADE, duration: 160, easing: EASE.standard },
    {
      child: '.convo-divider',
      pseudo: '::before',
      keyframes: DRAW_X,
      duration: 280,
      easing: EASE.panel,
    },
    {
      child: '.convo-divider',
      pseudo: '::after',
      keyframes: DRAW_X,
      duration: 280,
      easing: EASE.panel,
    },
    {
      child: '.convo-compact-sweep',
      keyframes: [
        { opacity: 0, transform: 'translateX(-100%)' },
        { opacity: 1, transform: 'translateX(40%)', offset: 0.35 },
        { opacity: 0, transform: 'translateX(180%)' },
      ],
      duration: 900,
      easing: EASE.standard,
      delay: 80,
    },
  ],
};

/**
 * Plays the enter animation once on a row (WAAPI). Only transform, opacity, and filter move on the row frame, so its
 * height (the value a virtualized list measures) does not change. When reduced, plays a 120ms opacity fade only.
 * Returns the number of animations started (for tests and measurement).
 */
export function playRowEnter(el: Element, kind: RowEnter): number {
  if (typeof el.animate !== 'function') return 0;
  if (isMotionReduced()) {
    el.animate([...FADE], { duration: DUR.micro * 1000, easing: cssBezier(EASE.standard) });
    return 1;
  }
  let count = 0;
  for (const track of ROW_ENTER[kind]) {
    const target = track.child === undefined ? el : el.querySelector(track.child);
    if (target === null || typeof target.animate !== 'function') continue;
    target.animate([...track.keyframes], {
      duration: track.duration,
      easing: cssBezier(track.easing),
      delay: track.delay ?? 0,
      fill: 'backwards',
      ...(track.pseudo === undefined ? {} : { pseudoElement: track.pseudo }),
    });
    count += 1;
  }
  return count;
}

// ── Height glide ─────────────────────────────────────────────────────────────────

/**
 * Glides the height from the old value to the new one when the content's height changes (a row disappears or appears).
 * Use it where there is no expand/collapse boundary (`Collapse`), for example when a finished activity group's collapsed
 * body folds into a one-line summary. On first render it only moves when a handed-off height (`handoff`) exists.
 * Does not move when reduced. Do not use it for content that keeps growing (streaming).
 */
export function HeightGlide(props: {
  readonly className?: string;
  /** Key of a row that left in the same commit (see `handoffHeight`). When set, the first render glides from that height to the current one */
  readonly handoff?: string;
  readonly children: ReactNode;
}): ReactNode {
  const outer = useRef<HTMLDivElement | null>(null);
  const inner = useRef<HTMLDivElement | null>(null);
  const { handoff } = props;
  useLayoutEffect(() => {
    const box = outer.current;
    const content = inner.current;
    if (box === null || content === null || typeof ResizeObserver === 'undefined') return undefined;
    // Heights are handled in the box's CSS px. Writing screen px (from getBoundingClientRect) straight into keyframes
    // would apply the app zoom twice.
    const heightOf = (el: HTMLElement): number =>
      cssPxOf(el.getBoundingClientRect().height, cssZoomOf(el));
    let last = heightOf(content);
    let running: Animation | null = null;
    const glide = (from: number, next: number): void => {
      if (Math.abs(next - from) < 1 || isMotionReduced() || typeof box.animate !== 'function')
        return;
      running?.cancel();
      box.style.overflow = 'hidden';
      const shrink = next < from;
      const animation = box.animate(
        [{ height: `${String(from)}px` }, { height: `${String(next)}px` }],
        {
          duration: (shrink ? DUR.exitLayout : DUR.enter) * 1000,
          easing: cssBezier(shrink ? EASE.standard : EASE.panel),
        },
      );
      running = animation;
      const done = (): void => {
        if (running !== animation) return;
        running = null;
        box.style.overflow = '';
      };
      animation.addEventListener('finish', done);
      animation.addEventListener('cancel', done);
    };
    const observer = new ResizeObserver(() => {
      const next = heightOf(content);
      // If the height is unchanged (only the width changed), do not retarget a glide that is already running
      if (next === last) return;
      const from = running === null ? last : heightOf(box);
      last = next;
      glide(from, next);
    });
    const left = handoff === undefined ? undefined : handoffHeightOf(handoff);
    if (left !== undefined) glide(left, last);
    observer.observe(content);
    return () => {
      observer.disconnect();
      running?.cancel();
    };
  }, [handoff]);
  return (
    <div ref={outer} className={props.className}>
      <div ref={inner}>{props.children}</div>
    </div>
  );
}

// ── Height handoff ───────────────────────────────────────────────────────────────

/** Height (CSS px) left by a row that leaves within the same commit. Cleared one tick later */
const handoffs = new Map<string, number>();

/**
 * Records a row's height when it unmounts. Use it where a new row takes the place of the old one in the same commit,
 * for example a tool-call row that was streaming and becomes a running row. The value is cleared after one tick,
 * so rows drawn again in a later commit (virtual list remount, older conversation) do not receive it.
 */
export function handoffHeight(key: string, px: number): void {
  // px is in CSS px. Divide screen px by the app zoom before passing it in
  handoffs.set(key, px);
  queueMicrotask(() => {
    handoffs.delete(key);
  });
}

/** Height left in the same commit, or undefined. Read-only, so effects that run twice see the same value */
export function handoffHeightOf(key: string): number | undefined {
  return handoffs.get(key);
}

// ── State change ─────────────────────────────────────────────────────────────────

/**
 * Whether the value has changed since this part mounted. False while it equals the first value; true from the first
 * change onward. Use it to play state-change motion (drawing a check, a failure flash) only at the moment of change,
 * not when an already finished row is drawn again.
 */
export function useChangedSinceMount(value: string): boolean {
  const [first] = useState(value);
  const [changed, setChanged] = useState(false);
  // Keeps information from the previous render (a React pattern). Once the value has changed, it stays true,
  // even if the value returns to the first one
  if (!changed && value !== first) setChanged(true);
  return changed || value !== first;
}

// ── List FLIP ────────────────────────────────────────────────────────────────────

/** Distance to move from the old slot to the new one. A new key is an enter; no movement gives null */
export function flipDeltaOf(
  before: ReadonlyMap<string, number>,
  key: string,
  top: number,
): { readonly kind: 'move'; readonly dy: number } | { readonly kind: 'enter' } | null {
  const old = before.get(key);
  if (old === undefined) return { kind: 'enter' };
  const dy = old - top;
  return Math.abs(dy) < 0.5 ? null : { kind: 'move', dy };
}

/**
 * Animates slot changes of `[data-flip-key]` elements inside the container with transform
 * (insert: opacity and 4px; move: slide from the old slot). Only checks commits where `version` changed. On first
 * render, and in commits where `scope` changed (for example a filter query changed), it only records the new slots
 * and does not move anything.
 */
export function useFlipList(
  container: RefObject<Element | null>,
  version: string,
  scope: string,
): void {
  const tops = useRef<Map<string, number> | null>(null);
  const last = useRef({ version, scope });
  useLayoutEffect(() => {
    const animate = last.current.scope === scope && last.current.version !== version;
    last.current = { version, scope };
    const root = container.current;
    if (root === null) return;
    // Slots are measured relative to the container, so scrolling the list does not skew the old values
    const origin = root.getBoundingClientRect().top;
    const next = new Map<string, number>();
    const els = [...root.querySelectorAll<HTMLElement>('[data-flip-key]')];
    for (const el of els) {
      const key = el.dataset['flipKey'];
      if (key !== undefined) next.set(key, el.getBoundingClientRect().top - origin);
    }
    const before = tops.current;
    tops.current = next;
    if (before === null || !animate || isMotionReduced()) return;
    // Slots are screen px, but transform uses CSS px inside the zoom, so divide by the zoom
    const zoom = cssZoomOf(root);
    for (const el of els) {
      const key = el.dataset['flipKey'];
      if (key === undefined || typeof el.animate !== 'function') continue;
      const delta = flipDeltaOf(before, key, next.get(key) ?? 0);
      if (delta === null) continue;
      if (delta.kind === 'enter') {
        el.animate([...rise(4)], { duration: 160, easing: cssBezier(EASE.enter) });
      } else {
        el.animate(
          [
            { transform: `translateY(${String(cssPxOf(delta.dy, zoom))}px)` },
            { transform: 'translateY(0px)' },
          ],
          { duration: DUR.layout * 1000, easing: cssBezier(EASE.panel) },
        );
      }
    }
  }, [container, version, scope]);
}

/**
 * While active, keeps the element from shrinking: its height never drops below the largest height seen. Released when inactive.
 * For a streaming reply. Markdown can briefly get shorter for a frame, for example while a closing code fence is being
 * written (a code line appears and disappears), or before a table header is complete (measured 12 to 31px). This keeps
 * the rows below, and the follow-to-bottom scroll, from jumping up and down.
 */
export function useHeightRatchet<E extends HTMLElement>(active: boolean): RefObject<E | null> {
  const el = useRef<E | null>(null);
  useLayoutEffect(() => {
    const box = el.current;
    if (box === null) return undefined;
    if (!active || typeof ResizeObserver === 'undefined') {
      box.style.minHeight = '';
      return undefined;
    }
    let max = 0;
    const observer = new ResizeObserver(() => {
      const height = box.offsetHeight;
      if (height > max) {
        max = height;
        box.style.minHeight = `${String(max)}px`;
      }
    });
    observer.observe(box);
    return () => {
      observer.disconnect();
    };
  }, [active]);
  return el;
}
