import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("popover", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(13);
    const primary = root.locator('[data-example="0"]');
    for (const example of [primary, root.locator('[data-example="11"]')]) {
      const b = example.getByRole("button");
      const text = await b.innerText();
      await b.click();
      const d = example.getByRole("dialog");
      await expect(d).toHaveAccessibleName(text);
      await d.getByText("Close").click();
      await expect(b).toBeFocused();
    }
    await expect(
      root.locator('[data-example="12"] button').first(),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Enter");
    const close = primary.getByText("Close");
    await expect(close).toBeFocused();
    await close.press("Escape");
    await expect(b).toBeFocused();
    await expect(b).toHaveAttribute("aria-expanded", "false");
  },
});
