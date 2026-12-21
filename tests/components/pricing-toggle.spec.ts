import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("pricing-toggle", {
  async interact(root) {
    const toggle = root.getByRole("switch");
    await toggle.click();
    await expect(toggle).toBeChecked();
    await expect(root).toContainText("$228 billed yearly");
  },
  async keyboard(root) {
    const toggle = root.getByRole("switch");
    await toggle.press("Space");
    await expect(toggle).toBeChecked();
    await toggle.press("Enter");
    await expect(root).toContainText("Billed monthly");
  },
});
