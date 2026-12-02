import type { CausticIcon, GlyphData } from './types.ts';
/**
 * Creates a Caustic Squircle React icon component from declarative glyph data.
 * - `muted`: 1.25px optical stroke.
 * - `default`: 1.5px optical stroke.
 * - `selected`: Optical Solid (filled silhouette + SSR-safe mask knockouts for closed shapes; 2px stroke for open lines).
 */
export declare function createCausticIcon(glyph: GlyphData): CausticIcon;
