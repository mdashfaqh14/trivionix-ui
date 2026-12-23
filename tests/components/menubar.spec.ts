import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("menubar", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const file = primary.getByRole("menuitem", { name: "File" });
    await file.click();
    const view = primary.getByRole("menuitem", { name: "View" });
    await view.hover();
    const grid = primary.getByRole("menuitemcheckbox");
    await grid.click();
    await expect(grid).toBeChecked();
    await expect(file).toHaveAttribute("aria-expanded", "false");
    const other = root.locator('[data-example="1"]');
    await other.getByRole("menuitem", { name: "Route" }).click();
    await expect(other.getByRole("menuitem", { name: "Save" })).toBeVisible();
    const disabled = other.getByRole("menuitem", { name: "Share" });
    await expect(disabled).toHaveAttribute("aria-disabled", "true");
    await disabled.focus();
    await disabled.press("ArrowDown");
    await expect(disabled).toHaveAttribute("aria-expanded", "false");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const item = (name: string) =>
      primary.getByRole("menuitem", { name, exact: true });
    const key = async (k: string) => primary.page().keyboard.press(k);
    await item("File").focus();
    await key("ArrowRight");
    await expect(item("Edit")).toBeFocused();
    await key("End");
    await expect(item("View")).toBeFocused();
    await key("f");
    await expect(item("File")).toBeFocused();
    await key("ArrowUp");
    await expect(item("Export")).toBeFocused();
    await key("ArrowRight");
    await expect(item("Map")).toBeFocused();
    await key("ArrowLeft");
    await expect(item("Export")).toBeFocused();
    await key("Home");
    await key("ArrowRight");
    await expect(item("Cut")).toBeFocused();
    await key("Escape");
    await expect(item("Edit")).toBeFocused();
    await expect(primary.locator('[role=menuitem][tabindex="0"]')).toHaveCount(
      1,
    );
  },
});
