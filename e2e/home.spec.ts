import { expect, test } from "@playwright/test";

// Smoke test: proves the production build starts and serves a page. Real
// journeys replace it as the app is built (docs/build-plan/mvp-plan.md).
test("the app builds and serves the home page", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("main")).toBeVisible();
});
