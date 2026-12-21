import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("checkbox", {
  async ready(root) {
    await expect(root.getByRole("checkbox")).toHaveJSProperty(
      "indeterminate",
      true,
    );
  },
  async interact(root) {
    const box = root.getByRole("checkbox");
    await expect(box).toHaveJSProperty("indeterminate", true);
    await root.getByText("Include all trail notes").click();
    await expect(box).toBeChecked();
    await expect(box).toHaveJSProperty("indeterminate", false);
  },
  async keyboard(root) {
    const box = root.getByRole("checkbox");
    await box.press("Space");
    await expect(box).toBeChecked();
    await box.press("Space");
    await expect(box).not.toBeChecked();
  },
});
