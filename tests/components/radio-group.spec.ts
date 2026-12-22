import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("radio-group", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Detailed").click();
    await expect(
      primary.getByRole("radio", { name: "Detailed" }),
    ).toBeChecked();
    await expect(
      root.locator('[data-example="1"] input').first(),
    ).toBeChecked();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const first = primary.getByRole("radio").first();
    await first.press("ArrowDown");
    await expect(
      primary.getByRole("radio", { name: "Detailed" }),
    ).toBeChecked();
    await first.press("Space");
    await expect(first).toBeChecked();
  },
});
