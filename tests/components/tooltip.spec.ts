import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("tooltip", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button").hover();
    await expect(primary.getByRole("tooltip")).toHaveText(
      "One grid square covers 2 km.",
    );
    await primary.getByRole("tooltip").hover();
    await expect(primary.getByRole("tooltip")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button");
    await trigger.focus();
    await expect(primary.getByRole("tooltip")).toBeVisible();
    await trigger.press("Escape");
    await expect(primary.getByRole("tooltip")).toBeHidden();
    await expect(trigger).toBeFocused();
  },
});
