import { test, expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
// Keep the current-day decoration out of the visual matrix. Locale tests cover today.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-15T12:00:00Z"));
});
runComponentSuite("calendar", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Next month" }).click();
    const day = primary.getByRole("button", { name: "Friday, July 2, 2027" });
    await day.click();
    await expect(day).toHaveAttribute("aria-pressed", "true");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const day = (iso: string) => primary.locator('[data-iso="' + iso + '"]');
    await day("2027-06-12").press("ArrowRight");
    await expect(day("2027-06-13")).toBeFocused();
    await day("2027-06-13").press("PageDown");
    await expect(day("2027-07-13")).toBeFocused();
    await day("2027-07-13").press("Enter");
    await expect(day("2027-07-13")).toHaveAttribute("aria-pressed", "true");
  },
});
