import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("toggle-group", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Month").click();
    await expect(primary.getByText("Month")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(primary.getByText("Day")).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Day").press("ArrowRight");
    await expect(primary.getByText("Week")).toBeFocused();
    await primary.getByText("Week").press("End");
    await expect(primary.getByText("Month")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
});
