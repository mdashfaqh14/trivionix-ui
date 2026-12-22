import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("kbd", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button").click();
    await expect(primary.locator("output")).toHaveText("Practiced · 1");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const action = primary.getByRole("button");
    await action.press("Shift+k");
    await expect(primary.locator("output")).toHaveText("Practiced · 1");
    await action.press("Enter");
    await expect(primary.locator("output")).toHaveText("Practiced · 2");
  },
});
