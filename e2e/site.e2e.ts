import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("porteføljen", () => {
  test("viser toppen uten feil i konsollen", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("nettsider folk faktisk");
    await expect(page.getByRole("heading", { name: "Utvalgte prosjekter" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("har ingen alvorlige feil i universell utforming", async ({ page }) => {
    // Uten animasjoner, så axe ikke måler kontrast midt i en inntoning.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const serious = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test("ruller ikke sidelengs", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("menyen går til seksjonene og markerer den aktive", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Hovedmeny" }).getByRole("link", { name: "Om meg" }).click();
    await expect(page.locator("#om")).toBeInViewport();
    await expect(page.locator('.site-header nav a[aria-current="true"]')).toHaveText("Om meg");
  });

  test("lenker til andre nettsteder åpnes trygt i ny fane", async ({ page }) => {
    await page.goto("/");
    const external = page.locator('a[href^="https://"]');
    expect(await external.count()).toBeGreaterThan(10);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });

  test("forhåndsvisningene peker til demoene og videoene er stille", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Åpne Nordly", exact: true })).toHaveAttribute("href", /ordermanager/);
    for (const video of await page.locator("video").all()) {
      expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.playsInline)).toBe(true);
    }
  });

  test("kopierer e-postadressen", async ({ page, context, browserName }) => {
    test.skip(browserName !== "chromium", "Tilgang til utklippstavla er bare satt opp for Chromium");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/#kontakt");
    await page.getByRole("button", { name: /Kopier e-postadressen/ }).click();
    await expect(page.getByRole("status")).toHaveText("E-postadressen er kopiert");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("khalidkhalif1507@gmail.com");
  });
});

test("introen teller til 100 og forsvinner", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator(".intro");
  await expect(intro).toBeVisible();
  await expect(intro).toContainText("100");
  await expect(intro).toHaveCount(0, { timeout: 5000 });
});

test.describe("med redusert bevegelse", () => {
  test.use({ reducedMotion: "reduce" });

  test("viser alt innhold uten å gli inn", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".reveal")).toHaveCount(0);
    await expect(page.locator(".intro")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Litt om meg" })).toBeAttached();
  });
});
