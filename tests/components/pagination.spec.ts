import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("pagination", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Page 12" }).click();
    await expect(primary.getByRole("button", { name: "Next" })).toBeDisabled();
    await expect(primary.locator("output")).toHaveText("Page 12 / 12");
    const middle = root.locator('[data-example="1"]');
    await middle.getByRole("button", { name: "Previous" }).click();
    await expect(middle.locator("[aria-current]")).toHaveText("12");
    await expect(middle.getByRole("button")).toHaveCount(7);
    await expect(root.locator('[data-example="3"] button:enabled')).toHaveCount(
      0,
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button", { name: "Next" });
    await b.focus();
    await b.press("Enter");
    await expect(b).toBeFocused();
    await b.press("Space");
    await expect(primary.locator("[aria-current]")).toHaveText("3");
  },
});
