import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("speed-dial", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button", { name: "Create" });
    await b.click();
    await primary.getByText("Photo").click();
    await expect(b).toBeFocused();
    await expect(primary.getByRole("group")).toBeHidden();
    const other = root.locator('[data-example="2"]');
    await other.getByRole("button", { name: "Share" }).click();
    await other.getByText("Email").click();
    await expect(other.getByRole("group")).toBeHidden();
    await expect(
      root.locator('[data-example="1"] button').first(),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button", { name: "Create" });
    await b.focus();
    await b.press("ArrowDown");
    await expect(primary.getByText("Sketch")).toBeFocused();
    await primary.page().keyboard.press("End");
    await expect(primary.getByText("Note")).toBeFocused();
    await primary.page().keyboard.press("ArrowUp");
    await expect(primary.getByText("Photo")).toBeFocused();
    await primary.page().keyboard.press("Escape");
    await expect(b).toBeFocused();
  },
});
