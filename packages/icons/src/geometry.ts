/**
 * Caustic Squircle geometry helpers (24x24 optical grid).
 * Produces continuous G2-style superellipse rounded rectangles that match Caustic's 1.65x squircle cards and controls.
 */
function n(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

/** Continuous G2 squircle rectangle path on the 24x24 grid. */
export function sqRect(x: number, y: number, w: number, h: number, k = 4): string {
  const x2 = x + w;
  const y2 = y + h;
  const c = Math.min(k, w / 2.2, h / 2.2);
  const b = c * 0.28;
  return [
    `M${n(x + c)} ${n(y)}`,
    `H${n(x2 - c)}`,
    `C${n(x2 - b)} ${n(y)} ${n(x2)} ${n(y + b)} ${n(x2)} ${n(y + c)}`,
    `V${n(y2 - c)}`,
    `C${n(x2)} ${n(y2 - b)} ${n(x2 - b)} ${n(y2)} ${n(x2 - c)} ${n(y2)}`,
    `H${n(x + c)}`,
    `C${n(x + b)} ${n(y2)} ${n(x)} ${n(y2 - b)} ${n(x)} ${n(y2 - c)}`,
    `V${n(y + c)}`,
    `C${n(x)} ${n(y + b)} ${n(x + b)} ${n(y)} ${n(x + c)} ${n(y)}Z`,
  ].join('');
}

/** Convenience builder for a standard 24x24 squircle frame node. */
export function sqBox(
  x: number,
  y: number,
  w: number,
  h: number,
  k = 4,
): readonly ['path', { readonly d: string }] {
  return ['path', { d: sqRect(x, y, w, h, k) }] as const;
}
