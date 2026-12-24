import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("backdrop", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    for (const [i, v] of ["dim", "blur"].entries()) {
      const group = i ? root.locator('[data-example="1"]') : primary;
      const opener = group.getByRole("button", { name: "Preview " + v });
      await opener.click();
      const modal = group.getByRole("dialog");
      await expect(modal).toBeVisible();
      const layer = modal.locator(".tx-backdrop");
      await expect(layer).toHaveCSS("background-color", /0\.44\)$/);
      await expect(layer).toHaveCSS(
        "backdrop-filter",
        i ? "blur(6px)" : "none",
      );
      await expect(layer).toHaveAttribute("aria-hidden", "true");
      await modal.getByRole("button", { name: "Close" }).click();
      await expect(modal).toBeHidden();
      await expect(opener).toBeFocused();
    }
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const opener = primary.getByRole("button", { name: "Preview dim" });
    await opener.focus();
    await opener.press("Enter");
    await expect(primary.getByRole("dialog")).toBeVisible();
    await primary.page().keyboard.press("Escape");
    await expect(opener).toBeFocused();
  },
});
