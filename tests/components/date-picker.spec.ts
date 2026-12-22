import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("date-picker", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button", { name: "Choose date" });
    await trigger.click();
    await primary.getByRole("button", { name: "2027-06-19" }).click();
    await expect(primary.getByRole("button")).toHaveText("2027-06-19");
    const pair = root.locator('[data-example="1"]');
    await pair.getByRole("button").click();
    for (const date of ["2027-06-18", "2027-06-12"])
      await pair.getByRole("button", { name: date }).click();
    await expect(pair.getByRole("button")).toHaveText(
      "2027-06-12 – 2027-06-18",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.locator("button").first();
    await trigger.press("Enter");
    const day = primary.getByRole("button", { name: "2027-06-12" });
    await expect(day).toBeFocused();
    await day.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.press("Enter");
    await day.press("ArrowRight");
    await primary.getByRole("button", { name: "2027-06-13" }).press("Enter");
    await expect(trigger).toHaveText("2027-06-13");
    await expect(trigger).toBeFocused();
  },
});
