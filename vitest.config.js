import { defineConfig } from "vitest/config";

// O vitest roda os testes unitários e de integração; os de tests/e2e são do Playwright.
export default defineConfig({
  test: { include: ["tests/unitario/**/*.test.js", "tests/integracao/**/*.test.js"] },
});
