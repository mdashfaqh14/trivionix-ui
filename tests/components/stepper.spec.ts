import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("stepper", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByText("Crew").locator("..")).toHaveAttribute(
      "aria-current",
      "step",
    );
    await expect(
      primary.locator('[data-state="completed"] svg[aria-hidden=true]'),
    ).toHaveCount(1);
    await expect(
      root.locator('[data-state="error"] svg[aria-hidden=true]'),
    ).toHaveCount(2);
    await primary.getByText("Review").click();
    await expect(primary.locator('[data-state="completed"]')).toHaveCount(2);
    const other = root.locator('[data-example="3"]');
    await other.getByText("Outline").click();
    await expect(other.locator("[aria-current]")).toContainText("Outline");
    await expect(other.getByText("File missing")).toBeVisible();
    await expect(other.getByRole("button", { name: /Publish/ })).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button").first();
    await b.focus();
    await b.press("Space");
    await expect(b).toHaveAttribute("aria-current", "step");
    await b.press("Tab");
    await primary.page().keyboard.press("Enter");
    await expect(primary.locator("[aria-current]")).toContainText("Crew");
  },
});
