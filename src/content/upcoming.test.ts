import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isSafeExternal } from "@/lib/site";
import { upcoming } from "./upcoming";

const exists = (src: string) => existsSync(path.join(process.cwd(), "public", src));

describe("prosjektene under utvikling", () => {
  it("har unike slugs", () => {
    expect(new Set(upcoming.map((p) => p.slug)).size).toBe(upcoming.length);
  });

  it("har bare https-lenker og nøyaktig én hovedknapp", () => {
    for (const p of upcoming) {
      for (const link of p.links) expect(isSafeExternal(link.href), link.href).toBe(true);
      expect(p.links.filter((l) => l.primary).length, p.slug).toBe(1);
    }
  });

  it("peker bare på bilder som finnes", () => {
    for (const p of upcoming) {
      expect(exists(p.logo), p.logo).toBe(true);
      if (p.image) expect(exists(p.image), p.image).toBe(true);
    }
  });
});
