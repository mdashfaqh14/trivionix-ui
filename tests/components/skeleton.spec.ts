import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("skeleton", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(6);
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.click();
    await expect(primary.locator("[aria-busy]")).toHaveAttribute(
      "aria-busy",
      "false",
    );
    await expect(primary.getByText("Bay survey · 12 sites")).toBeVisible();
    await b.click();
    await expect(primary.locator(".bones")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Space");
    await expect(primary.getByRole("status")).toHaveText("Survey ready");
    await b.press("Enter");
    await expect(primary.getByRole("status")).toContainText("Loading");
  },
});
