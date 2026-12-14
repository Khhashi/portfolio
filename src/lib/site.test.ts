import { describe, expect, it } from "vitest";
import { asset, isSafeExternal, mailto, site, videoSources } from "./site";

describe("asset", () => {
  it("legger til basePath foran filer", () => {
    expect(asset("/img/a.webp", "/portfolio")).toBe("/portfolio/img/a.webp");
  });

  it("tåler at stien mangler skråstrek og at basePath slutter med skråstrek", () => {
    expect(asset("img/a.webp", "/portfolio/")).toBe("/portfolio/img/a.webp");
  });

  it("virker uten basePath", () => {
    expect(asset("/vid/b.mp4", "")).toBe("/vid/b.mp4");
  });

  it("lar fullstendige lenker være som de er", () => {
    expect(asset("https://example.com/x.png", "/portfolio")).toBe("https://example.com/x.png");
  });
});

describe("mailto", () => {
  it("lager en e-postlenke", () => {
    expect(mailto(site.email)).toBe(`mailto:${site.email}`);
  });

  it("koder emnet", () => {
    expect(mailto("a@b.no", "Hei & takk")).toBe("mailto:a@b.no?subject=Hei%20%26%20takk");
  });
});

describe("isSafeExternal", () => {
  it("godtar https", () => {
    expect(isSafeExternal(site.github)).toBe(true);
  });

  it("avviser http uten kryptering", () => {
    expect(isSafeExternal("http://example.com")).toBe(false);
  });

  it("avviser javascript: og ugyldige lenker", () => {
    expect(isSafeExternal("javascript:alert(1)")).toBe(false);
    expect(isSafeExternal("ikke en lenke")).toBe(false);
  });
});

describe("videoSources", () => {
  it("gir WebM først og MP4 som reserve", () => {
    expect(videoSources("/vid/a.mp4")).toEqual([
      { src: "/vid/a.webm", type: "video/webm" },
      { src: "/vid/a.mp4", type: "video/mp4" },
    ]);
  });
});
