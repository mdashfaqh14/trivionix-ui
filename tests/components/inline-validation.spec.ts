import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("inline-validation", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(5);
    const primary = root.locator('[data-example="0"]');
    const name = primary.getByLabel("Route name");
    await name.fill("X");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Name too short.");
    await name.fill("Pass");
    await expect(primary.getByRole("status")).toHaveText("Name accepted.");
    const code = root.locator('[data-example="2"]').getByLabel("Sector code");
    await code.fill("Pass");
    await expect(code).toHaveAccessibleDescription("Enter a letter and digit.");
    await expect(root.locator('[data-example="3"] input')).toBeDisabled();
    await expect(root.locator('[data-example="4"] input')).not.toBeEditable();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const name = primary.getByRole("textbox");
    await name.focus();
    await name.press("Tab");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await name.pressSequentially("Bay");
    await expect(name).toHaveAttribute("aria-invalid", "false");
  },
});
