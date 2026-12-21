import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("hold-to-confirm", {
  async interact(root, page) {
    const button = root.getByRole("button");
    await button.hover();
    await page.mouse.down();
    await expect(root.getByRole("status")).toHaveText("Deleted");
    await page.mouse.up();
  },
  async keyboard(root, page) {
    const button = root.getByRole("button");
    await button.press("Space");
    await expect(button).toContainText("Hold to delete");
    await page.keyboard.down("Enter");
    await expect(root.getByRole("status")).toHaveText("Deleted");
    await page.keyboard.up("Enter");
  },
});
