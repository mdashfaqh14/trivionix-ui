import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("switch", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const field = primary.getByRole("switch");
    await field.click();
    await expect(field).toBeChecked();
    await expect(root.getByRole("switch").last()).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const field = primary.getByRole("switch");
    await field.press("Space");
    await expect(field).toBeChecked();
    await field.press("Enter");
    await expect(field).not.toBeChecked();
  },
});
