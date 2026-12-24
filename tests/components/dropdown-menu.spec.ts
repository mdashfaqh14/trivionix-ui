import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("dropdown-menu", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const other = root.locator('[data-example="1"]');
    const otherTrigger = other.getByRole("button");
    if ((await otherTrigger.getAttribute("aria-expanded")) === "false")
      await otherTrigger.click();
    const labels = other.getByRole("menuitemcheckbox");
    await expect(labels).toBeChecked();
    await labels.click();
    await expect(labels).not.toBeChecked();
    const trigger = primary.getByRole("button", { name: "Route actions" });
    await trigger.click();
    const pin = primary.getByRole("menuitemcheckbox");
    await pin.click();
    await expect(pin).toBeChecked();
    await primary.getByRole("menuitemradio", { name: "Roomy" }).click();
    await expect(
      primary.getByRole("menuitemradio", { name: "Compact" }),
    ).not.toBeChecked();
    await expect(
      primary.getByRole("menuitemradio", { name: "Roomy" }),
    ).toBeChecked();
    await primary.getByRole("menuitem", { name: "Export" }).click();
    const submenu = primary.getByRole("menu", { name: "Export" });
    await expect(submenu).toHaveAttribute(
      "data-placement",
      root.page().viewportSize()!.width === 360 ? /top|bottom/ : /left|right/,
    );
    await primary.getByRole("menuitem", { name: "Report" }).click();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(
      root.locator('[data-example="2"]').getByRole("button"),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button");
    await trigger.focus();
    await trigger.press("ArrowDown");
    const key = async (k: string) => primary.page().keyboard.press(k);
    await expect(
      primary.getByRole("menuitem", { name: "Rename" }),
    ).toBeFocused();
    await key("ArrowDown");
    await key("ArrowRight");
    const sub = primary.getByRole("menuitem", { name: "Report" });
    await expect(sub).toBeFocused();
    await key("End");
    await expect(
      primary.getByRole("menuitem", { name: "Spreadsheet" }),
    ).toBeFocused();
    await key("ArrowLeft");
    await expect(
      primary.getByRole("menuitem", { name: "Export" }),
    ).toBeFocused();
    await key("p");
    await key("Space");
    await expect(primary.getByRole("menuitemcheckbox")).toBeChecked();
    await key("Home");
    await key("ArrowUp");
    await expect(
      primary.getByRole("menuitem", { name: "Delete" }),
    ).toBeFocused();
    await key("Enter");
    await expect(primary.getByRole("menu")).toBeVisible();
    await key("Escape");
    await expect(trigger).toBeFocused();
  },
});
