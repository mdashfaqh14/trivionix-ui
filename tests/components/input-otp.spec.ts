import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("input-otp", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const fields = primary.getByRole("textbox");
    await fields.first().click();
    await fields.first().evaluate((el) => {
      const data = new DataTransfer();
      data.setData("text/plain", "12-3456");
      el.dispatchEvent(
        new ClipboardEvent("paste", {
          clipboardData: data,
          bubbles: true,
          cancelable: true,
        }),
      );
    });
    await expect(fields.last()).toHaveValue("6");
    await expect(fields.nth(2)).toHaveValue("3");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const fields = primary.getByRole("textbox");
    await fields.first().press("7");
    await expect(fields.nth(1)).toBeFocused();
    await fields.nth(1).press("Backspace");
    await expect(fields.first()).toHaveValue("");
    await expect(fields.first()).toBeFocused();
  },
});
