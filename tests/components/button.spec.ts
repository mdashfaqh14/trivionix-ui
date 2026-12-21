import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("button", {
  async interact(root) {
    const button = root.getByRole("button");
    await button.click();
    await expect(button).toBeDisabled();
    await expect(button).toHaveText("Sending…");
    await expect(button).toBeEnabled();
  },
  async keyboard(root) {
    const button = root.getByRole("button");
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-busy", "true");
  },
});
