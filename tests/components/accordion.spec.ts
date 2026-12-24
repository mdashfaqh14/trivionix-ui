import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("accordion", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Parking").click();
    await expect(primary.getByText("Use the lower lot.")).toBeVisible();
    await expect(primary.getByText("Meet at the eastern gate.")).toBeHidden();
    await expect(
      primary.getByRole("button", { name: "Shuttle" }),
    ).toBeDisabled();
    const other = root.locator('[data-example="1"]');
    await other.getByText("Supplies").click();
    await other.getByText("Clothing").click();
    await expect(other.locator('[aria-expanded="true"]')).toHaveCount(2);
    await root.getByText("Route notes").click();
    await expect(root.getByText("Cross the stone bridge.")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByText("Arrival");
    await b.focus();
    await b.press("ArrowUp");
    const next = primary.getByText("Parking");
    await expect(next).toBeFocused();
    await next.press("Space");
    await expect(next).toHaveAttribute("aria-expanded", "true");
    await next.press("Home");
    await expect(b).toBeFocused();
    await b.press("Enter");
    await expect(next).toHaveAttribute("aria-expanded", "false");
  },
});
