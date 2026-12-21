import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("button", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(17);
    root = root.locator('[data-example="0"]');
    const button = root.getByRole("button");
    await button.click();
    await expect(button).toBeDisabled();
    await expect(button).toHaveText("Sending…");
    await expect(button).toBeEnabled();
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const button = root.getByRole("button");
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-busy", "true");
  },
});
