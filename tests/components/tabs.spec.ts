import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("tabs", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("tab", { name: "Time" }).click();
    await expect(primary.getByRole("tabpanel")).toHaveText("Allow two hours.");
    const period = root.locator('[data-example="2"]');
    await period.getByRole("tab", { name: "Year" }).click();
    await expect(period.getByRole("tabpanel")).toHaveAccessibleName("Year");
    await expect(period.getByRole("tabpanel")).toHaveText("Eighteen visits.");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const first = primary.getByRole("tab").first();
    await first.focus();
    await first.press("End");
    await expect(primary.getByRole("tab").last()).toBeFocused();
    await primary.page().keyboard.press("ArrowRight");
    await expect(first).toBeFocused();
    const group = root.locator('[data-example="1"]');
    await group.getByRole("tab", { name: "Notes" }).press("ArrowRight");
    await expect(group.getByRole("tab", { name: "Files" })).toBeFocused();
    await expect(group.getByRole("tabpanel")).toHaveText("Two maps saved.");
  },
});
