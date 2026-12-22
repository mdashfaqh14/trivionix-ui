import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("list", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const row = primary.getByRole("button").first();
    await row.click();
    await expect(row).toHaveAttribute("aria-pressed", "true");
    await expect(root.locator('[data-example="1"] button')).toHaveCount(0);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const rows = primary.getByRole("button");
    await rows.first().press("Tab");
    await expect(rows.nth(1)).toBeFocused();
    await rows.nth(1).press("Space");
    await expect(rows.nth(1)).toHaveAttribute("aria-pressed", "false");
  },
});
