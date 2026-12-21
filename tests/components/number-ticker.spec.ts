import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("number-ticker", {
  async ready(root) {
    const grid = root.locator("dl");
    await grid.scrollIntoViewIfNeeded();
    await expect(grid.locator('[data-value="1280"]')).toHaveText("1,280");
    await expect(grid.locator('[data-value="99.98"]')).toHaveText("99.98");
  },
  async interact(root) {
    await root.locator("dl").scrollIntoViewIfNeeded();
    await expect(root.locator('[data-value="99.98"]')).toHaveText("99.98");
    await expect(root.locator("dt")).toHaveCount(4);
  },
  async keyboard(root, page) {
    // The metrics are read-only. Scrolling must not introduce a tab stop or duplicate announcements.
    await page.keyboard.press("End");
    await expect(root.locator("dl :is(button,a,input,[tabindex])")).toHaveCount(
      0,
    );

    await expect(
      root.locator("dd").first().locator("span:not([aria-hidden])").first(),
    ).toHaveText("1,280");
  },
});
