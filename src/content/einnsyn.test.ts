import { describe, expect, it } from "vitest";
import { einnsynSteps } from "./einnsyn";

describe("eInnsyn-demoen", () => {
  it("holder pekeren innenfor bildet", () => {
    for (const step of einnsynSteps) {
      expect(step.x).toBeGreaterThanOrEqual(0);
      expect(step.x).toBeLessThanOrEqual(100);
      expect(step.y).toBeGreaterThanOrEqual(0);
      expect(step.y).toBeLessThanOrEqual(100);
    }
  });

  it("skriver bare ett søk", () => {
    expect(einnsynSteps.filter((s) => s.type).length).toBe(1);
  });
});
