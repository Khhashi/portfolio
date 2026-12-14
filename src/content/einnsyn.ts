/** Stegene i den animerte forhåndsvisningen av eInnsyn, i prosent av bildet. */
export type DemoStep = { x: number; y: number; type?: string };

export const einnsynSteps: DemoStep[] = [
  { x: 22, y: 32.5 },
  { x: 84, y: 32.5, type: "postjournal" },
  { x: 80, y: 53.5 },
];
