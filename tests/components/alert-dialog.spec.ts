import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("alert-dialog", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByText("Discard draft");
    await trigger.click();
    await expect(primary.getByRole("alertdialog")).toHaveAccessibleName(
      "Discard this route?",
    );
    await primary.getByText("Discard", { exact: true }).click();
    await expect(primary.locator("output")).toHaveText("Draft discarded.");
    await expect(trigger).toBeFocused();
    await expect(
      root.locator("[data-example='1'] button").first(),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByText("Discard draft");
    await b.focus();
    await b.press("Enter");
    const cancel = primary.getByText("Cancel");
    await expect(cancel).toBeFocused();
    await cancel.press("Escape");
    await expect(primary.locator("dialog")).toBeHidden();
    await expect(b).toBeFocused();
  },
});
