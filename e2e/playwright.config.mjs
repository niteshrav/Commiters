import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./specs",
  workers: 1,
  timeout: 30_000,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: process.env.E2E_FRONTEND_URL ?? "http://localhost:5173",
    acceptDownloads: true,
    trace: "retain-on-failure",
  },
});
