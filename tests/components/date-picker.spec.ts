import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("date-picker", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button", { name: "Choose date" });
    await trigger.click();
    await primary
      .getByRole("button", { name: "Saturday, June 19, 2027" })
      .click();
    await expect(primary.getByRole("button")).toHaveText("Jun 19, 2027");
    const pair = root.locator('[data-example="1"]');
    await pair.getByRole("button").click();
    for (const date of ["2027-06-18", "2027-06-12"])
      await pair.locator('[data-iso="' + date + '"]').click();
    await expect(pair.getByRole("button")).toHaveText(
      "Jun 12, 2027 – Jun 18, 2027",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.locator("button").first();
    await trigger.press("Enter");
    const day = primary.getByRole("button", {
      name: "Saturday, June 12, 2027",
    });
    await expect(day).toBeFocused();
    await day.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.press("Enter");
    await day.press("ArrowRight");
    await primary
      .getByRole("button", { name: "Sunday, June 13, 2027" })
      .press("Enter");
    await expect(trigger).toHaveText("Jun 13, 2027");
    await expect(trigger).toBeFocused();
  },
});
