import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("context-menu", {
  overlay: true,
  async openOverlay(example) {
    await example.getByRole("button").click({ button: "right" });
  },
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const target = primary.getByRole("button");
    await target.click({ button: "right", position: { x: 18, y: 16 } });
    const menu = primary.getByRole("menu");
    await expect(menu).toBeVisible();
    const pos = await menu.evaluate(
      (el) =>
        el.getBoundingClientRect().left -
        (el.previousElementSibling as HTMLElement).getBoundingClientRect().left,
    );
    expect(Math.abs(pos - 18)).toBeLessThanOrEqual(1);
    await primary.getByRole("menuitem", { name: "Archive" }).click();
    await expect(target).toBeFocused();
    const folder = root.locator('[data-example="1"]');
    await folder.getByRole("button").click({ button: "right" });
    const pin = folder.getByRole("menuitemcheckbox");
    await pin.click();
    await expect(pin).toBeChecked();
    await expect(
      root.locator('[data-example="2"] button').first(),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const target = primary.getByRole("button");
    for (const key of ["Shift+F10", "ContextMenu"]) {
      await target.focus();
      await target.press(key);
      const first = primary.getByRole("menuitem", { name: "Rename" });
      await expect(first).toBeFocused();
      await first.press("Escape");
      await expect(target).toBeFocused();
    }
  },
});
