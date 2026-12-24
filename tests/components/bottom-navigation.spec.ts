import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("bottom-navigation", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Saved" }).click();
    await expect(primary.locator("[aria-current]")).toHaveAccessibleName(
      "Saved",
    );
    const other = root.locator('[data-example="3"]');
    await other.getByRole("button", { name: "Pins" }).click();
    await expect(other.getByText("Pins")).toBeVisible();
    await expect(other.getByText("Base")).toBeHidden();
    await expect(other.getByRole("button", { name: "Mail" })).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button").first();
    await b.focus();
    await b.press("Tab");
    await primary.page().keyboard.press("Space");
    await expect(primary.locator("[aria-current]")).toHaveAccessibleName(
      "Saved",
    );
  },
});
