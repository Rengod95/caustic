import type { GlyphData, IconEmphasis } from './types.ts';
export interface RenderSvgOptions {
    size?: number | undefined;
    emphasis?: IconEmphasis | undefined;
}
/** Renders a GlyphData entry to a clean, standalone SVG string (for Copy SVG, Figma paste, and static export). */
export declare function renderGlyphSvg(glyph: GlyphData, options?: RenderSvgOptions): string;
/** Renders a named Caustic icon to a standalone SVG string, or undefined if the name is unknown. */
export declare function renderIconSvg(name: string, options?: RenderSvgOptions): string | undefined;
