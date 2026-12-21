import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("button-group", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    root = root.locator('[data-example="0"]');
    const trigger = root.getByRole("button", { name: "More actions" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await root.getByText("Schedule").click();
    await expect(root.locator("output")).toContainText("Schedule");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const trigger = root.getByRole("button", { name: "More actions" });
    await trigger.press("Enter");
    await trigger.press("Tab");
    const next = root.getByText("Schedule");
    await expect(next).toBeFocused();
    await next.press("Escape");
    await expect(trigger).toBeFocused();
    await root.getByText("Publish").press("Enter");
    await expect(root.locator("output")).toContainText("Publish");
  },
});
