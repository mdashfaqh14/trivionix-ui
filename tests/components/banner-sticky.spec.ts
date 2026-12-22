import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("banner-sticky", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    for (const example of [primary, root.locator('[data-example="2"]')]) {
      const area = example.getByRole("region");
      const banner = example.locator("aside");
      const y = await banner.evaluate((el) => el.getBoundingClientRect().top);
      await area.evaluate((el) => (el.scrollTop = 80));
      expect(
        await banner.evaluate((el) => el.getBoundingClientRect().top),
      ).toBeCloseTo(y, 0);
      await example.getByText("Dismiss").click();
      await expect(banner).toBeHidden();
      await example.getByText("Restore").click();
      await expect(banner).toBeVisible();
    }
    await expect(root.locator('[data-example="1"] button')).toHaveCount(0);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByText("Dismiss");
    await b.focus();
    await b.press("Space");
    const restore = primary.getByText("Restore");
    await expect(restore).toBeFocused();
    await restore.press("Enter");
    await expect(b).toBeFocused();
  },
});
