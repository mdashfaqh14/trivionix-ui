import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("icon-button", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    root = root.locator('[data-example="0"]');
    const button = root.getByRole("button", { name: "Bookmark note" });
    await button.hover();
    await expect(root.getByRole("tooltip")).toBeVisible();
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const button = root.getByRole("button");
    await button.focus();
    await expect(root.getByRole("tooltip")).toBeVisible();
    await button.press("Escape");
    await expect(root.getByRole("tooltip")).toBeHidden();
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
});
