import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("table", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const cell = primary.locator("tbody td").first(),
      height = () => cell.evaluate((el) => el.getBoundingClientRect().height);
    const initial = await height();
    await primary.getByRole("button").click();
    await expect.poll(height).toBeLessThan(initial);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const toggle = primary.getByRole("button");
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await toggle.press("Tab");
    const region = primary.getByRole("region");
    await expect(region).toBeFocused();
    await region.press("End");
    await expect
      .poll(() => region.evaluate((el) => el.scrollTop))
      .toBeGreaterThan(0);
    await expect(primary.getByRole("columnheader").first()).toHaveCSS(
      "position",
      "sticky",
    );
  },
});
