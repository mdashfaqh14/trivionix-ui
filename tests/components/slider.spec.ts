import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("slider", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const slider = primary.getByRole("slider");
    await slider.click();
    await expect(primary.locator("output")).not.toHaveText("25");
    await expect(root.getByRole("slider").last()).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("slider").press("ArrowRight");
    await expect(primary.locator("output")).toHaveText("26");
    const range = root.locator('[data-example="1"]');
    await range.getByRole("slider").first().press("End");
    await expect(range.locator("output")).toHaveText("75 – 75");
  },
});
