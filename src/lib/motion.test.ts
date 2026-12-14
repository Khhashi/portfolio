import { describe, expect, it } from "vitest";
import { activeSection, centerOffset, magnetPull, scrollProgress } from "./motion";

describe("scrollProgress", () => {
  it("går fra 0 til 1", () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0);
    expect(scrollProgress(1000, 3000, 1000)).toBe(0.5);
    expect(scrollProgress(2000, 3000, 1000)).toBe(1);
  });

  it("gir 0 når siden ikke kan rulles", () => {
    expect(scrollProgress(0, 800, 1000)).toBe(0);
  });

  it("holder seg innenfor 0–1 ved strikk-rulling på iOS", () => {
    expect(scrollProgress(-50, 3000, 1000)).toBe(0);
    expect(scrollProgress(2100, 3000, 1000)).toBe(1);
  });
});

describe("centerOffset og magnetPull", () => {
  it("er 0 midt på", () => {
    expect(centerOffset(640, 1280)).toBe(0);
    expect(magnetPull(150, 100, 100, 0.25)).toBe(0);
  });

  it("trekker mot pekeren", () => {
    expect(magnetPull(200, 100, 100, 0.25)).toBe(12.5);
  });
});

describe("activeSection", () => {
  it("er -1 før første seksjon", () => {
    expect(activeSection([900, 2000, 3000], 1000)).toBe(-1);
  });

  it("velger den siste seksjonen som har passert linja", () => {
    expect(activeSection([-500, 300, 1500], 1000)).toBe(1);
  });
});
