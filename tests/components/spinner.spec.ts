import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("spinner", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(6);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByRole("status")).toHaveText("Saving draft");
    await primary.getByRole("button").click();
    await expect(primary.getByRole("status")).toHaveText("Complete");
    const other = root.locator('[data-example="3"]');
    await expect(other.getByRole("status")).toHaveText("Reading map");
    await other.getByRole("button").click();
    await expect(other.getByRole("status")).toHaveText("Complete");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Enter");
    await expect(b).toHaveText("Restart");
    await b.press("Space");
    await expect(primary.getByRole("status")).toHaveText("Saving draft");
  },
});
