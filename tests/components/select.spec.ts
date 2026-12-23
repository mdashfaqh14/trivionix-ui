import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("select", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    root = root.locator('[data-example="0"]');
    const trigger = root.getByRole("combobox");
    await trigger.click();
    await root.getByRole("option", { name: "Cedar Pass" }).click();
    await expect(trigger).toContainText("Cedar Pass");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const trigger = root.getByRole("combobox");
    await trigger.press("End");
    await trigger.press("Escape");
    await expect(trigger).toContainText("Beacon Hill");
    await trigger.press("c");
    await trigger.press("o");
    await trigger.press("Enter");
    await expect(trigger).toContainText("Coastal Path");
    await trigger.press("ArrowDown");
    await trigger.press("ArrowDown");
    await trigger.press("Space");
    await expect(trigger).toContainText("North Ridge");
  },
});
