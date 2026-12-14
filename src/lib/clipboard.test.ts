import { describe, expect, it, vi } from "vitest";
import { copyText } from "./clipboard";

/** Et minimalt dokument, så testen kan kjøre uten nettleser. */
function fakeDocument(execResult: boolean | "throw") {
  const area = { value: "", style: {} as Record<string, string>, setAttribute: vi.fn(), select: vi.fn(), remove: vi.fn() };
  const doc = {
    createElement: vi.fn(() => area),
    body: { append: vi.fn() },
    execCommand: vi.fn(() => {
      if (execResult === "throw") throw new Error("ikke støttet");
      return execResult;
    }),
  };
  return { doc: doc as unknown as Document, area };
}

const nav = (writeText: () => Promise<void>) => ({ clipboard: { writeText } }) as unknown as Navigator;

describe("copyText", () => {
  it("bruker Clipboard API når det virker", async () => {
    const write = vi.fn(() => Promise.resolve());
    const { doc } = fakeDocument(false);
    await expect(copyText("a@b.no", doc, nav(write))).resolves.toBe(true);
    expect(write).toHaveBeenCalledWith("a@b.no");
  });

  it("faller tilbake til execCommand og rydder opp etterpå", async () => {
    const { doc, area } = fakeDocument(true);
    await expect(copyText("a@b.no", doc, nav(() => Promise.reject(new Error("nektet"))))).resolves.toBe(true);
    expect(area.value).toBe("a@b.no");
    expect(area.remove).toHaveBeenCalled();
  });

  it("gir false når ingen av delene virker", async () => {
    const { doc } = fakeDocument("throw");
    await expect(copyText("a@b.no", doc, nav(() => Promise.reject(new Error("nektet"))))).resolves.toBe(false);
  });
});
