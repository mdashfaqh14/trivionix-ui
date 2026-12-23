import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("drawer", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(5);
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button");
    await trigger.click();
    const grip = primary.getByRole("slider");
    await expect(grip).toHaveAttribute("aria-valuenow", "70");
    await grip.scrollIntoViewIfNeeded();
    const box = await grip.boundingBox();
    if (!box) throw Error("Missing drawer grip");
    const mouse = primary.page().mouse;
    await mouse.move(box.x + box.width - 6, box.y + 10);
    await mouse.down();
    await mouse.move(box.x + box.width - 110, box.y + 10, { steps: 6 });
    await mouse.up();
    await expect(primary.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
    const other = root.locator('[data-example="3"]');
    await other.getByRole("button").click();
    await expect(other.getByRole("slider")).toHaveAttribute(
      "aria-valuenow",
      "60",
    );
    await other.getByText("Close").click();
    await expect(
      root.locator('[data-example="4"] button').first(),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Space");
    const grip = primary.getByRole("slider");
    await grip.focus();
    await grip.press("ArrowRight");
    await expect(grip).toHaveAttribute("aria-valuenow", "95");
    await grip.press("Home");
    await expect(grip).toHaveAttribute("aria-valuenow", "50");
    await grip.press("Escape");
    await expect(b).toBeFocused();
  },
});
