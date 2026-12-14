import { describe, expect, it } from "vitest";
import { education, skills } from "./about";

describe("utdanning", () => {
  it("er sortert med nyeste først", () => {
    const years = education.map((e) => e.to);
    expect([...years].sort((a, b) => b - a)).toEqual(years);
  });

  it("har gyldige årstall", () => {
    for (const e of education) expect(e.from).toBeLessThan(e.to);
  });
});

describe("verktøy", () => {
  it("har unike områder", () => {
    expect(new Set(skills.map((s) => s.area)).size).toBe(skills.length);
  });
});
