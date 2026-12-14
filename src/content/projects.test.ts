import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isSafeExternal } from "@/lib/site";
import { projects } from "./projects";

const exists = (src: string) => existsSync(path.join(process.cwd(), "public", src));

describe("prosjektene", () => {
  it("har unike slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("har bare https-lenker", () => {
    for (const p of projects) {
      const links = [p.demo.href, p.code.href, ...p.features.flatMap((f) => f.links?.map((l) => l.href) ?? [])];
      for (const link of links) expect(isSafeExternal(link), link).toBe(true);
    }
  });

  it("har logo og et stillbilde som finnes", () => {
    for (const p of projects) {
      expect(exists(p.logo), p.logo).toBe(true);
      const still = p.preview.poster ?? p.preview.image;
      expect(still && exists(still), p.slug).toBe(true);
    }
  });

  it("har tre punkter og teknologier", () => {
    for (const p of projects) {
      expect(p.features.length).toBe(3);
      expect(p.tech.length).toBeGreaterThan(3);
    }
  });
});
