import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Lokalt kan en ferdig installert Chromium brukes, hvis nedlasting ikke er mulig.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

/** Kjører mot det statiske bygget i out/. Kjør `npm run build` først. */
export default defineConfig({
  testDir: "e2e",
  testMatch: "*.e2e.ts",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${port}`, trace: "on-first-retry", launchOptions: { executablePath } },
  projects: [
    { name: "stor skjerm", use: { ...devices["Desktop Chrome"], launchOptions: { executablePath } } },
    { name: "mobil", use: { ...devices["Pixel 7"], launchOptions: { executablePath } } },
  ],
  webServer: {
    command: "npm run start",
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
