import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("typography", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    const article = primary.getByRole("article");
    await expect(article).toHaveCSS("font-size", "16px");
    await primary.getByRole("button").click();
    await expect(article).toHaveCSS("font-size", "19px");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const toggle = primary.getByRole("button");
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await toggle.press("Enter");
    await expect(primary.getByRole("article")).toHaveAttribute(
      "data-size",
      "standard",
    );
  },
});
