import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("checkbox", {
  async ready(root) {
    root = root.locator('[data-example="0"]');
    await expect(root.getByRole("checkbox")).toHaveJSProperty(
      "indeterminate",
      true,
    );
  },
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    root = root.locator('[data-example="0"]');
    const box = root.getByRole("checkbox");
    await expect(box).toHaveJSProperty("indeterminate", true);
    await root.getByText("Include all trail notes").click();
    await expect(box).toBeChecked();
    await expect(box).toHaveJSProperty("indeterminate", false);
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const box = root.getByRole("checkbox");
    await box.press("Space");
    await expect(box).toBeChecked();
    await box.press("Space");
    await expect(box).not.toBeChecked();
  },
});
