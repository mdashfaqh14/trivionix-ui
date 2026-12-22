import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("input-group", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("searchbox");
    await field.click();
    await expect(root.locator("kbd")).toHaveText("Esc");
    await field.fill("map");
    await expect(field).toHaveValue("map");
  },
  async keyboard(root) {
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("searchbox");
    await field.press("Escape");
    await root.page().keyboard.press("/");
    await expect(field).toBeFocused();
    await field.press("m");
    await field.press("Escape");
    await expect(field).toHaveValue("");
    await expect(root.locator("kbd")).toHaveText("/");
  },
});
