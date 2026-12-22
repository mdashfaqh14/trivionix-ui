import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("data-table", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await primary.getByLabel("Saddle").check();
    await primary.getByText("Next").click();
    await expect(primary.locator("tbody")).toContainText("Pine");
    await expect(primary.locator("output")).toContainText("1 selected");
    await primary.getByLabel("Show km").uncheck();
    await expect(primary.locator("thead th")).toHaveCount(2);
    await primary.getByLabel("Filter sites").fill("sad");
    await expect(primary.getByLabel("Saddle")).toBeChecked();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.locator("thead button").nth(1);
    await b.focus();
    await b.press("Enter");
    await expect(primary.locator("tbody tr").first()).toContainText("Bay");
    await b.press("Space");
    await expect(primary.locator("tbody tr").first()).toContainText("Pine");
  },
});
