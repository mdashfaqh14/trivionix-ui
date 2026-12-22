import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("transfer-list", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const lists = primary.locator("fieldset");
    await lists.first().getByText("Grove").click();
    await primary.getByText("Add selected").click();
    await expect(lists.last().getByText("Grove")).toBeVisible();
    await expect(primary.locator("output")).toHaveText("Added 1");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const box = primary.getByRole("checkbox", { name: "River" });
    await box.press("Space");
    await box.press("Tab");
    const action = primary.getByText("Remove selected");
    await expect(action).toBeFocused();
    await action.press("Enter");
    await expect(
      primary.locator("fieldset").first().getByText("River"),
    ).toBeVisible();
  },
});
