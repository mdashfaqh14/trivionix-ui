import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("select-native", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("combobox", { name: /Delivery cadence/ });
    await field.selectOption({ label: "Monthly" });
    await expect(field).toHaveValue("Monthly");
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("combobox");
    await field.press("ArrowDown");
    await expect(field).toHaveValue("Weekly");
    await field.press("Home");
    await expect(field).toHaveValue("Daily");
  },
});
