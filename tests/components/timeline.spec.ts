import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("timeline", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const d = primary.locator("details").first();
    await d.locator("summary").click();
    await expect(d).toHaveAttribute("open", "");
    await expect(root.locator('[data-example="1"] [open]')).toHaveCount(0);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const s = primary.locator("summary").last();
    await s.focus();
    await s.press("Enter");
    await expect(primary.locator("[open]")).toContainText("wind speed");
    await s.press("Space");
    await expect(primary.locator("[open]")).toHaveCount(0);
  },
});
