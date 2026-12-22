// Playwright checks. Supply a fresh page at the app root for each case.
// W05 uses a context where localStorage writes fail.
import assert from "node:assert/strict";

export const checks = {
  async W05(page) {
    await page.locator('#answer').fill('9999');
    await page.locator('#submit').click();
    await page.locator('#explanation').waitFor();
    await page.locator('[data-mode="review"]').click();
    assert.match(await page.locator('.storage-note').innerText(), /저장하지 못/);
    assert.ok(await page.locator('#export').isEnabled());
    assert.ok(await page.locator('#unsaved').isVisible());
  },
  async W12(page) {
    await page.locator('#answer').fill('  ');
    await page.locator('#submit').click();
    assert.match(await page.locator('body').innerText(), /정답을 먼저 입력/);
    await page.locator('#answer').fill('9999');
    await page.locator('#submit').click();
    await page.locator('#explanation').waitFor();
    assert.doesNotMatch(await page.locator('body').innerText(), /정답을 먼저 입력/);
    await page.locator('#next').click();
    assert.doesNotMatch(await page.locator('body').innerText(), /정답을 먼저 입력/);
  }
};
