import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("calendar", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Next month" }).click();
    const day = primary.getByRole("button", { name: "2027-07-02" });
    await day.click();
    await expect(day).toHaveAttribute("aria-pressed", "true");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const day = (name: string) => primary.getByRole("button", { name });
    await day("2027-06-12").press("ArrowRight");
    await expect(day("2027-06-13")).toBeFocused();
    await day("2027-06-13").press("PageDown");
    await expect(day("2027-07-13")).toBeFocused();
    await day("2027-07-13").press("Enter");
    await expect(day("2027-07-13")).toHaveAttribute("aria-pressed", "true");
  },
});
