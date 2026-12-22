import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("avatar", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button").click();
    await expect(primary.getByRole("listitem")).toHaveCount(4);
    await expect(primary.getByText("Sol Reed")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button");
    await trigger.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await trigger.press("Escape");
    await expect(primary.getByRole("list")).toBeHidden();
  },
});
