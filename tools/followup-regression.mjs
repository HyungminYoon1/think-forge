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
  async G04(page) {
    // Disposable browser context only. Fill until the next write cannot grow.
    const fillStorage = () => page.evaluate(() => {
      window.testPads = [];
      for (let n = 131072; n > 1; n = Math.floor(n / 2)) {
        for (let j = 0; j < 60; j++) {
          const key = "regression-pad-" + n + "-" + j;
          try { localStorage.setItem(key, "x".repeat(n)); window.testPads.push(key); }
          catch { break; }
        }
      }
    });
    const releaseSpace = () => page.evaluate(() => {
      for (const key of window.testPads) localStorage.removeItem(key);
    });
    const guarded = () => page.evaluate(() => !window.dispatchEvent(new Event("beforeunload", {cancelable:true})));
    const click = sel => page.locator(sel).first().click();
    const play = async () => {
      await page.locator("#answer").fill("9999999");
      await click("#submit");
    };
    await play();
    await page.waitForFunction(() => document.getElementById("xp-count").textContent !== "0 XP");
    assert.equal(await guarded(), false);
    await click("#next");
    await fillStorage();
    await play();
    await page.locator("#unsaved").waitFor();
    assert.equal(await guarded(), true, "protect the unsaved answer");
    const download = page.waitForEvent("download");
    await click("#backup-now");
    const {readFile} = await import("node:fs/promises");
    const data = JSON.parse(await readFile(await (await download).path(), "utf8"));
    assert.equal(data.record.answered, 2);
    await releaseSpace();
    await click("#retry-save");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("think-forge-v1"))?.answered === 2);
    assert.equal(await guarded(), false);
    await page.reload();
    assert.notEqual(await page.locator("#xp-count").textContent(), "0 XP");
  },
};
