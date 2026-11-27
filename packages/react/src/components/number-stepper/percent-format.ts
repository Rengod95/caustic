/** Text to a percent value: "64", "64%" and " 64 % " all read as 64; null for anything else. */
export function parsePercent(text: string): number | null {
  const n = Number(text.trim().replace(/\s*%$/, ''));
  return text.trim() !== '' && Number.isFinite(n) ? n : null;
}

/** A percent value to text: 64 reads "64%". */
export function formatPercent(value: number): string {
  return `${value}%`;
}
