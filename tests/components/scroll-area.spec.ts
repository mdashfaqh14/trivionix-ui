import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("scroll-area", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const region = primary.getByRole("region");
    await expect(region.locator("..")).toHaveAttribute("data-after", "");
    await region.hover();
    await primary.page().mouse.wheel(0, 800);
    await expect(region.locator("..")).toHaveAttribute("data-before", "");
    await expect(region.locator("..")).not.toHaveAttribute("data-after", "");
    const horizontal = root.getByRole("region", { name: "Hours" });
    await horizontal.hover();
    await primary.page().mouse.wheel(900, 0);
    await expect(horizontal.locator("..")).toHaveAttribute("data-before", "");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const region = primary.getByRole("region");
    await region.focus();
    await region.press("End");
    await expect
      .poll(() => region.evaluate((el) => el.scrollTop))
      .toBeGreaterThan(10);
    await region.press("Tab");
    const hours = root.getByRole("region", { name: "Hours" });
    await expect(hours).toBeFocused();
    await hours.press("ArrowRight");
    await expect
      .poll(() => hours.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(0);
  },
});
