// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async H11(page) {
    await page.fill("#seed", "audit042");
    await page.click("#apply-seed");
    for (let i = 0; i < 3; i++) {
      await page.click("#skip");
      await page.click("#next");
    }
    await page.click('[data-mode="review"]');
    await page.click("#skip");
    await page.click("#next");
    const controls = ["[data-subject=cs]", "#difficulty", "#topic", "#seed", "#apply-seed"];
    for (const selector of controls) assert(await page.isDisabled(selector), selector);
    assert.match(await page.innerText("#seed-help"), /복습/);
    await page.click("[data-mode=learn]");
    for (const selector of controls) assert(await page.isEnabled(selector), selector);
    await page.click("[data-subject=cs]");
    await page.selectOption("#difficulty", "1");
    await page.fill("#seed", "CS9876");
    await page.click("#apply-seed");
    assert.match(await page.innerText("#breadcrumb"), /컴퓨터과학/);
    assert.equal(await page.inputValue("#seed"), "CS9876");
  },

  async H14(page) {
    await page.fill("#seed", "audit042");
    await page.click("#apply-seed");
    for (let i = 0; i < 3; i++) {
      await page.click("#skip");
      await page.click("#next");
    }
    await page.click('[data-mode="review"]');
    const progress = () => page.locator("#progress").evaluate(el => Math.round(parseFloat(el.style.width)));
    assert.equal(await progress(), 0);
    for (const expected of [33, 67, 100]) {
      await page.click("#skip");
      assert.equal(await progress(), expected);
      await page.click("#next");
      assert.equal(await progress(), expected);
    }
  },
};
