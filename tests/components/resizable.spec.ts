import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("resizable", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const grip = primary.getByRole("separator");
    await grip.dblclick();
    await expect(grip).toHaveAttribute("aria-valuenow", "15");
    await grip.dblclick();
    await expect(grip).toHaveAttribute("aria-valuenow", "45");
    const other = root.locator('[data-example="1"]').getByRole("separator");
    await other.dblclick();
    await expect(other).toHaveAttribute("aria-valuenow", "15");
    await expect(other).toHaveAttribute("aria-orientation", "horizontal");
    await grip.hover();
    const mouse = primary.page().mouse,
      rect = (await grip.boundingBox())!;
    await mouse.down();
    await mouse.move(rect.x + 40, rect.y + rect.height / 2, { steps: 4 });
    await mouse.up();
    await expect(grip).not.toHaveAttribute("aria-valuenow", "45");
    await expect
      .poll(() => grip.evaluate(() => localStorage.getItem("tx-demo-files")))
      .toEqual(await grip.getAttribute("aria-valuenow"));
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("separator");
    await b.focus();
    await b.press("Home");
    await expect(b).toHaveAttribute("aria-valuenow", "15");
    await b.press("Shift+ArrowRight");
    await expect(b).toHaveAttribute("aria-valuenow", "25");
    await b.press("Enter");
    await expect(b).toHaveAttribute("aria-valuenow", "15");
    await b.press("Enter");
    await expect(b).toHaveAttribute("aria-valuenow", "25");
    await b.press("End");
    await expect(b).toHaveAttribute("aria-valuenow", "85");
  },
});
