import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("badge", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(5);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Remove Field review" }).click();
    await expect(primary.getByText("Undo removal")).toBeFocused();
    await primary.getByText("Undo removal").click();
    await expect(primary.getByText("Field review")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const close = primary.getByRole("button", { name: /Remove Field/ });
    await close.press("Space");
    const undo = primary.getByText("Undo removal");
    await expect(undo).toBeFocused();
    await undo.press("Enter");
    await expect(close).toBeFocused();
  },
});
