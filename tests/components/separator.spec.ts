import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("separator", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const rule = primary.getByRole("separator");
    await primary.getByRole("button").click();
    await expect(rule).toHaveAttribute("aria-orientation", "vertical");
    await expect(rule).toHaveCSS("width", "1px");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const toggle = primary.getByRole("button");
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await toggle.press("Enter");
    await expect(primary.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "horizontal",
    );
  },
});
