/** Ren matte for bevegelsene, så den kan testes uten nettleser. */

/** Hvor langt ned på siden man er, fra 0 til 1. */
export function scrollProgress(scrollY: number, scrollHeight: number, viewport: number): number {
  const max = scrollHeight - viewport;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / max));
}

/** Pekerens posisjon fra -0.5 til 0.5, der 0 er midt på skjermen. */
export function centerOffset(position: number, size: number): number {
  if (size <= 0) return 0;
  return position / size - 0.5;
}

/** Hvor mye en knapp trekkes mot pekeren. */
export function magnetPull(pointer: number, start: number, size: number, strength: number): number {
  return (pointer - start - size / 2) * strength;
}

/** Hvilken seksjon menyen skal markere: den siste som har passert en linje 40 % ned på skjermen. */
export function activeSection(tops: number[], viewport: number): number {
  let active = -1;
  tops.forEach((top, i) => {
    if (top < viewport * 0.4) active = i;
  });
  return active;
}
