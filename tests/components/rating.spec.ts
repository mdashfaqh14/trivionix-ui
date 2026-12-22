import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("rating", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(5);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("slider").click();
    await expect(primary.locator("output")).toHaveText("2.5 / 5");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const slider = primary.getByRole("slider");
    await slider.press("ArrowLeft");
    await expect(slider).toHaveValue("3");
    await slider.press("End");
    await expect(primary.locator("output")).toHaveText("5.0 / 5");
  },
});
