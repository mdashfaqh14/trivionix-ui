import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("input", {
  async interact(root) {
    const field = root.getByRole("textbox");
    await field.fill("outline");
    await root.getByRole("button", { name: "Clear field" }).click();
    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
  },
  async keyboard(root) {
    const field = root.getByRole("textbox");
    await field.press("Tab");
    const clear = root.getByRole("button");
    await expect(clear).toBeFocused();
    await clear.press("Space");
    await expect(field).toBeFocused();
    await field.press("a");
    await expect(field).toHaveValue("a");
  },
});
