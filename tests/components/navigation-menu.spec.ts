import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("navigation-menu", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const explore = primary.getByRole("button", { name: "Explore" });
    await explore.click();
    await expect(primary.getByRole("link")).toHaveCount(4);
    await primary.getByText("Prepare").click();
    await expect(explore).toHaveAttribute("aria-expanded", "false");
    await expect(primary.getByText("Maps")).toHaveAttribute("href", "#maps");
    const other = root.locator('[data-example="1"]');
    await other.getByText("Read", { exact: true }).click();
    await expect(other.getByText("Botany")).toBeVisible();
    await expect(other.getByText("Borrow")).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByText("Explore");
    await b.focus();
    await b.press("Enter");
    await b.press("Tab");
    const link = primary.getByText("Ridge walks");
    await expect(link).toBeFocused();
    await link.press("Escape");
    await expect(b).toBeFocused();
    await b.press("ArrowRight");
    const next = primary.getByText("Prepare");
    await expect(next).toBeFocused();
    await next.press("ArrowDown");
    await expect(primary.getByText("Packing list")).toBeFocused();
  },
});
