// Run each check from the app root in a fresh Playwright browser context.
import assert from "node:assert/strict";

export const checks = {
  async N09(page) {
    await page.locator("[data-mode=review]").click();
    await page.locator("#session-result button").click();
    assert.ok(await page.locator("#question").isVisible());
    assert.ok(await page.locator("#session-result").isHidden());
    assert.ok(await page.locator("#answer:visible, #choices button:visible").count());
  },
};
