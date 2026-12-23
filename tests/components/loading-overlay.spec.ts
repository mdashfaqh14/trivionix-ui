import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("loading-overlay", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByRole("status")).toHaveText("Updating route");
    await expect(primary.locator("[aria-busy]")).toHaveJSProperty(
      "inert",
      true,
    );
    await primary.getByText("Finish").click();
    await expect(
      primary.getByRole("button", { name: "Open route" }),
    ).toBeVisible();
    const other = root.locator('[data-example="1"]');
    await other.getByText("Load").click();
    await expect(other.getByRole("status")).toHaveText("Reading notes");
    await expect(other.getByRole("button", { name: "Open notes" })).toHaveCount(
      0,
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const toggle = primary.getByText("Finish");
    await toggle.focus();
    await toggle.press("Space");
    await primary.page().keyboard.press("Shift+Tab");
    await expect(
      primary.getByRole("button", { name: "Open route" }),
    ).toBeFocused();
  },
});
