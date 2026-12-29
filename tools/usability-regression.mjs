// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async J07(page) {
    const prompts = [];
    page.removeAllListeners("dialog");
    page.on("dialog", d => { prompts.push(d.message()); return d.dismiss(); });
    const seed = await page.inputValue("#seed");
    const level = await page.inputValue("#difficulty");
    await page.fill("#answer", "12345");
    await page.selectOption("#difficulty", "2");
    assert.equal(prompts.length, 1);
    assert.equal(await page.inputValue("#difficulty"), level);
    assert.equal(await page.inputValue("#seed"), seed);
    assert.equal(await page.inputValue("#answer"), "12345");
    page.removeAllListeners("dialog");
    page.on("dialog", d => d.accept());
    await page.selectOption("#difficulty", "2");
    assert.equal(await page.inputValue("#difficulty"), "2");
    assert.equal(await page.inputValue("#answer"), "");
  },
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
  async I04(page) {
    await page.click("[data-mode=challenge]");
    await page.click("#skip");
    await page.click("#next");
    await page.fill("#answer", "321");
    const seed = await page.inputValue("#seed");
    const prompts = [];
    page.removeAllListeners("dialog");
    page.on("dialog", dialog => {
      prompts.push(dialog.message());
      return prompts.length === 1 ? dialog.dismiss() : dialog.accept();
    });
    await page.click("#clear");
    assert.match(prompts[0], /시험/);
    assert.match(prompts[0], /답안/);
    assert.match(prompts[0], /시간/);
    assert.equal(await page.inputValue("#seed"), seed);
    assert.equal(await page.inputValue("#answer"), "321");
    assert.match(await page.innerText("#question-number"), /02/);
    await page.click("#clear");
    await page.waitForFunction(() => document.querySelector("#answer").value === "");
    assert.equal(prompts.length, 2);
    assert.match(await page.innerText("#question-number"), /01/);
  },
};
