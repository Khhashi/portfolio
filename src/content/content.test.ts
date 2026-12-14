import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { collage } from "./hero";
import { tech } from "./tech";

const publicFile = (src: string) => path.join(process.cwd(), "public", src);

describe("kollasjen", () => {
  it("har en alt-tekst på hvert bilde", () => {
    for (const image of collage) expect(image.alt.trim().length).toBeGreaterThan(5);
  });

  it("peker bare på filer som finnes", () => {
    for (const image of collage) expect(existsSync(publicFile(image.src)), image.src).toBe(true);
  });
});

describe("teknologibåndet", () => {
  it("har ingen duplikater", () => {
    expect(new Set(tech).size).toBe(tech.length);
  });
});
