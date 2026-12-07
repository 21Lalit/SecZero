import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/e2e",
  workers: 1,
  retries: 0,
  timeout: 120000,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4173",
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
    ...(process.env.SECZERO_BROWSER_PATH
      ? { launchOptions: { executablePath: process.env.SECZERO_BROWSER_PATH } }
      : {}),
  },
  webServer: {
    command: "node scripts/next.mjs start --hostname 127.0.0.1 --port 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
