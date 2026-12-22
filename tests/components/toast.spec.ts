import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("toast", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const notices = primary.getByRole("listitem");
    await expect(notices).toHaveCount(2);
    await primary.getByText("Undo").first().click();
    await expect(primary.getByRole("status")).toHaveText("Lake loop restored");
    await primary.getByText("Archive route").click();
    await expect(notices).toHaveCount(2);
    const label = notices.first().locator("span");
    await label.scrollIntoViewIfNeeded();
    const box = await label.boundingBox();
    if (!box) throw Error("Missing swipe area");
    const mouse = primary.page().mouse;
    await mouse.move(box.x + 5, box.y + 6);
    await mouse.down();
    await mouse.move(box.x + 100, box.y + 6, { steps: 5 });
    await mouse.up();
    await expect(notices).toHaveCount(1);
    await expect(primary.getByRole("status")).toHaveText(
      "Cliff path dismissed",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByLabel("Dismiss Lake loop");
    await b.focus();
    await b.press("Enter");
    const undo = primary.getByText("Undo");
    await expect(undo).toBeFocused();
    await undo.press("Space");
    await expect(primary.getByText("Archive route")).toBeFocused();
  },
});
