import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("stat", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.click();
    await expect(primary.locator("p")).toBeVisible();
    await b.click();
    await expect(primary.locator("p")).toBeHidden();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Space");
    await expect(b).toHaveAttribute("aria-expanded", "true");
  },
});
