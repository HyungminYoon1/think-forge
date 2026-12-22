// Run each check with a fresh Playwright page at the app root.
import assert from "node:assert/strict";

export const checks = {
  async R08(page) {
    const guarded = () => page.evaluate(() => {
      const event = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    });
    assert.equal(await guarded(), false);
    await page.locator("[data-mode=challenge]").click();
    await page.locator("#answer").fill("12345");
    assert.equal(await guarded(), true);
    assert.match(await page.locator("#challenge-help").textContent(), /새로고침/);
    page.removeAllListeners("dialog");
    page.once("dialog", dialog => dialog.accept());
    await page.locator("[data-mode=learn]").click();
    assert.equal(await guarded(), false);
  },
  async R11(page) {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage disabled", "SecurityError"); }
      });
    });
    await page.reload();
    const note = page.locator("#storage-label");
    assert.ok(await note.isVisible());
    const message = await note.innerText();
    assert.match(message, /이 탭|이번 탭|저장.*(차단|불가|없습니다|못)/);
    assert.doesNotMatch(message, /전체 삭제/);
  },
};
