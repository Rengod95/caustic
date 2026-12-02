import type { ComponentProps, JSX } from 'react';

/**
 * Emphasis step of a Caustic glyph:
 * - `muted`: 1.25px optical stroke for quiet chrome.
 * - `default`: 1.5px optical stroke (standard).
 * - `selected`: Optical Solid (filled silhouette with crisp mask cutouts for closed shapes; 2px stroke for open lines).
 */
export type IconEmphasis = 'muted' | 'default' | 'selected';

/** Props every Caustic icon accepts. Compatible with Lucide call sites. */
export interface CausticIconProps extends ComponentProps<'svg'> {
  /** Width and height when no CSS sizing class overrides it. Default 24. */
  size?: number | string | undefined;
  /**
   * Accepted for Lucide compatibility and ignored; `emphasis`
   * (`'muted'` 1.25 / `'default'` 1.5 / `'selected'` 2 or Optical Solid) governs optical weight.
   */
  strokeWidth?: number | string | undefined;
  /** Accepted for Lucide compatibility and ignored. */
  absoluteStrokeWidth?: boolean | undefined;
  /** Emphasis step. Falls back to the nearest IconEmphasisProvider, then 'default'. */
  emphasis?: IconEmphasis | undefined;
}

/** A Caustic icon component (React 19; ref is a regular prop). */
export type CausticIcon = ((props: CausticIconProps) => JSX.Element) & {
  displayName?: string;
};

/** Declarative SVG primitive node for Caustic icon specs. */
export type SvgPrimitive =
  | readonly [
      'path',
      {
        readonly d: string;
        readonly fill?: 'currentColor' | 'none';
        readonly stroke?: 'none' | 'currentColor';
        readonly strokeWidth?: number;
        readonly fillRule?: 'evenodd' | 'nonzero';
      },
    ]
  | readonly [
      'circle',
      {
        readonly cx: number;
        readonly cy: number;
        readonly r: number;
        readonly fill?: 'currentColor' | 'none';
        readonly stroke?: 'none' | 'currentColor';
        readonly strokeWidth?: number;
      },
    ]
  | readonly [
      'rect',
      {
        readonly x: number;
        readonly y: number;
        readonly width: number;
        readonly height: number;
        readonly rx?: number;
        readonly ry?: number;
        readonly fill?: 'currentColor' | 'none';
        readonly stroke?: 'none' | 'currentColor';
        readonly strokeWidth?: number;
      },
    ]
  | readonly [
      'line',
      {
        readonly x1: number;
        readonly y1: number;
        readonly x2: number;
        readonly y2: number;
        readonly strokeWidth?: number;
      },
    ]
  | readonly ['polyline', { readonly points: string; readonly strokeWidth?: number }]
  | readonly [
      'polygon',
      {
        readonly points: string;
        readonly fill?: 'currentColor' | 'none';
        readonly stroke?: 'none' | 'currentColor';
      },
    ];

/** Optical Solid layer specification for closed-body glyphs. */
export interface SolidSpec {
  /** Filled body geometry rendered with fill="currentColor" stroke="none". */
  readonly fill: readonly SvgPrimitive[];
  /** Optional knockout shapes punched out of `fill` via an SSR-safe SVG mask. */
  readonly cut?: readonly SvgPrimitive[];
  /** Optional companion strokes drawn over/outside the filled body (e.g. handles, lids, stems). */
  readonly stroke?: readonly SvgPrimitive[];
}

/** Domain classification aligned with Caustic Core & Pro 6-axis architecture. */
export type IconDomain =
  | 'core'
  | 'ai-agentic'
  | 'identity'
  | 'billing'
  | 'data-ops'
  | 'dev-ops'
  | 'marketing'
  | 'editor';

/** Functional category for browsing and filtering in the /icons hub. */
export type IconCategory =
  | 'navigation'
  | 'actions'
  | 'files'
  | 'status'
  | 'ai-agentic'
  | 'identity'
  | 'billing'
  | 'data-ops'
  | 'dev-ops'
  | 'communication'
  | 'media'
  | 'editor';

/** Authoring definition for one Caustic icon. */
export interface IconDef {
  /** PascalCase export name (e.g. 'ShieldCheck'). */
  readonly name: string;
  /** Primary UI category. */
  readonly category: IconCategory;
  /** Product domain axis. */
  readonly domain: IconDomain;
  /** Search keywords for /icons hub and CLI discovery. */
  readonly tags: readonly string[];
  /** Default/muted outline primitives on the 24x24 Caustic Squircle grid. */
  readonly outline: readonly SvgPrimitive[];
  /** Optional Optical Solid specification for emphasis="selected". Open-stroke glyphs omit this and step stroke to 2px. */
  readonly solid?: SolidSpec;
}

/** Runtime-minimal glyph payload baked into generated icon components. */
export interface GlyphData {
  readonly name: string;
  readonly outline: readonly SvgPrimitive[];
  readonly solid?: SolidSpec;
}

/** Public metadata entry for /icons search and CLI discovery. */
export interface IconMeta {
  readonly name: string;
  readonly kebab: string;
  readonly category: IconCategory;
  readonly domain: IconDomain;
  readonly tags: readonly string[];
  readonly hasSolid: boolean;
}
