import { defineConfig, devices } from "@playwright/test";

// Cada `npm run test:e2e` sobe um servidor novo na porta 3100, com os dados zerados.
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 10_000,
  expect: { timeout: 3_000 },
  use: { baseURL: "http://localhost:3100", actionTimeout: 3_000 },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "PORT=3100 npm start",
    url: "http://localhost:3100",
    reuseExistingServer: false,
  },
});
