import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("meter", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button").click();
    await expect(primary.getByRole("meter")).toHaveAttribute(
      "aria-valuetext",
      "1 L",
    );
    const air = root.locator('[data-example="1"]');
    await air.getByRole("button").click();
    await expect(air.getByRole("meter")).toHaveAttribute("aria-valuenow", "9");
    await expect(air.getByRole("meter")).toHaveAccessibleName(
      "Air temperature",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Enter");
    await b.press("Space");
    await expect(primary.getByRole("meter")).toHaveAttribute(
      "aria-valuenow",
      "2",
    );
  },
});
