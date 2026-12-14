/** Myk inngang: rask start, rolig slutt. */
export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - (1 - clamped) ** 3;
}

/** Tallet som skal vises etter `elapsed` millisekunder av en telling som varer `duration`. */
export function countUpValue(target: number, elapsed: number, duration: number): number {
  if (duration <= 0) return target;
  return Math.round(target * easeOutCubic(elapsed / duration));
}

/** Norsk tallformat med mellomrom som tusenskille, for eksempel «4 300». */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("nb-NO").format(value).replace(/ /g, " ");
}
