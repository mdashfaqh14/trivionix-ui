import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("empty", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button").click();
    await expect(primary.getByRole("status")).toHaveText("Note created.");
    await primary.getByText("Reset demo").click();
    await expect(primary.getByRole("heading")).toHaveText("No field notes yet");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const action = primary.getByRole("button");
    await action.press("Enter");
    await expect(action).toHaveText("Reset demo");
    await action.press("Space");
    await expect(action).toHaveText("Create a note");
    const pending = root.locator('[data-example="1"] button');
    await pending.press("Enter");
    await expect(pending).toBeFocused();
    await expect(pending).toHaveText("Creating…");
  },
});
