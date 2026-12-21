import { defineConfig, chromium } from "@playwright/test";
import { existsSync } from "node:fs";
const baseURL = "http://127.0.0.1:3210";
const system = "/usr/bin/chromium";
const executablePath =
  process.env.CHROMIUM_PATH ??
  (!existsSync(chromium.executablePath()) && existsSync(system)
    ? system
    : undefined);
export default defineConfig({
  testDir: "tests",
  workers: 4,
  timeout: 60000,
  reporter: [
    ["list"],
    ["json", { outputFile: "playwright-report/results.json" }],
    ["./scripts/meta-reporter.ts"],
  ],
  use: { baseURL, launchOptions: { executablePath } },
  webServer: {
    env: { TX_GALLERY_FIXTURE: "1" },
    command:
      "next build --webpack && next start --hostname 127.0.0.1 --port 3210",
    url: baseURL + "/tokens",
    timeout: 120000,
  },
});
