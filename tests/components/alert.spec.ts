import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("alert", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.click();
    await expect(primary.getByRole("status")).toBeHidden();
    await b.click();
    await expect(primary.getByRole("status")).toBeVisible();
    await expect(root.getByRole("alert")).toContainText("Sync failed");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Enter");
    await expect(b).toBeFocused();
    await expect(b).toHaveText("Restore notice");
    await b.press("Space");
    await expect(b).toHaveText("Dismiss");
  },
});
