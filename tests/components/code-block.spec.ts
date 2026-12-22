import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("code-block", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("map.html").click();
    await expect(primary.locator("[data-mark=true]")).toContainText(
      "<b>East</b>",
    );
    const page = primary.page();
    await page
      .context()
      .grantPermissions(["clipboard-write", "clipboard-read"]);
    await page.bringToFront();
    await primary.getByText("Copy", { exact: true }).click();
    await expect(primary.locator(".copy")).toHaveText("Copied");
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toContain("<b>East</b>");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const tab = primary.getByRole("tab").first();
    await tab.focus();
    await tab.press("ArrowRight");
    await expect(primary.getByRole("tab").nth(1)).toBeFocused();
    await primary.getByRole("tab").nth(1).press("End");
    await expect(primary.getByRole("tab").last()).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
});
