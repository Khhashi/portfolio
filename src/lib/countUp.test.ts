import { describe, expect, it } from "vitest";
import { countUpValue, easeOutCubic, formatNumber } from "./countUp";

describe("easeOutCubic", () => {
  it("starter på 0 og slutter på 1", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
  });

  it("holder seg mellom 0 og 1 også utenfor området", () => {
    expect(easeOutCubic(-1)).toBe(0);
    expect(easeOutCubic(2)).toBe(1);
  });

  it("er over halvveis når halve tiden har gått", () => {
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5);
  });
});

describe("countUpValue", () => {
  it("ender på målet", () => {
    expect(countUpValue(4300, 1400, 1400)).toBe(4300);
    expect(countUpValue(4300, 9999, 1400)).toBe(4300);
  });

  it("starter på 0", () => {
    expect(countUpValue(600, 0, 1400)).toBe(0);
  });

  it("viser målet med en gang når varigheten er 0", () => {
    expect(countUpValue(380, 0, 0)).toBe(380);
  });

  it("gir hele tall underveis", () => {
    expect(Number.isInteger(countUpValue(380, 333, 1400))).toBe(true);
  });
});

describe("formatNumber", () => {
  it("bruker vanlig mellomrom som tusenskille", () => {
    expect(formatNumber(4300)).toBe("4 300");
    expect(formatNumber(600)).toBe("600");
  });
});
