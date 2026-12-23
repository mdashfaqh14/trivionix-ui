import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("combobox", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("combobox");
    await field.fill("xyz");
    await expect(root.getByRole("status")).toHaveText("No teams found");
    await field.fill("alp");
    await root.getByRole("option", { name: "Alpine" }).click();
    await field.fill("riv");
    await root.getByRole("option", { name: "River" }).click();
    await expect(root.getByRole("button")).toHaveCount(2);
    await root.getByRole("button", { name: "Remove Alpine" }).click();
    await expect(root.getByRole("button")).toHaveCount(1);
  },
  async keyboard(root) {
    const pending = root.locator('[data-example="2"] input');
    await expect(pending).toHaveAttribute("aria-disabled", "true");
    await expect(pending).not.toHaveAttribute("disabled");
    await pending.focus();
    await pending.press("ArrowDown");
    await expect(pending).toBeFocused();
    await expect(pending).toHaveAttribute("aria-expanded", "false");
    root = root.locator('[data-example="0"]');
    const field = root.getByRole("combobox");
    await field.focus();
    await expect(root.getByRole("option")).toHaveCount(4);
    await field.press("ArrowDown");
    await field.press("Enter");
    await expect(
      root.getByRole("button", { name: "Remove Coastal" }),
    ).toBeVisible();
    await field.press("Backspace");
    await expect(root.getByRole("button")).toHaveCount(0);
    await field.press("ArrowDown");
    await field.press("Escape");
    await expect(field).toHaveAttribute("aria-expanded", "false");
  },
});
