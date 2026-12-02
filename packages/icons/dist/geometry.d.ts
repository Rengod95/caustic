/** Continuous G2 squircle rectangle path on the 24x24 grid. */
export declare function sqRect(x: number, y: number, w: number, h: number, k?: number): string;
/** Convenience builder for a standard 24x24 squircle frame node. */
export declare function sqBox(x: number, y: number, w: number, h: number, k?: number): readonly ['path', {
    readonly d: string;
}];
