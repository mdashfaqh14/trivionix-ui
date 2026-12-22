import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("tree-view", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Field notes").click();
    await primary.getByText("Surveys").click();
    await primary.getByText("Bay.csv").click();
    await expect(primary.locator("[aria-selected=true]")).toHaveAccessibleName(
      "Bay.csv",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const item = (name: string) =>
      primary.getByRole("treeitem", { name, exact: true });
    const first = item("Field notes");
    await first.focus();
    for (const key of ["ArrowRight", "ArrowRight", "ArrowDown"])
      await primary.page().keyboard.press(key);
    await expect(item("Surveys")).toBeFocused();
    await item("Surveys").press("ArrowLeft");
    await expect(first).toBeFocused();
    await first.press("*");
    await expect(item("Pass.jpg")).toBeVisible();
    await first.press("End");
    await expect(item("Index.txt")).toBeFocused();
    await item("Index.txt").press("r");
    await expect(item("Readme.md")).toBeFocused();
    await item("Readme.md").press("Space");
    await expect(item("Readme.md")).toHaveAttribute("aria-selected", "true");
    await item("Readme.md").press("Home");
    await expect(first).toBeFocused();
  },
});
