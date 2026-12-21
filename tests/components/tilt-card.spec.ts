import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("tilt-card", {
  async interact(root) {
    const card = root.getByRole("article");
    await card.hover({ position: { x: 35, y: 35 } });
    await expect
      .poll(() =>
        card.evaluate(
          (el) => new DOMMatrix(getComputedStyle(el).transform).is2D,
        ),
      )
      .toBe(false);
  },
  async keyboard(root) {
    const card = root.getByRole("article");
    await card.focus();
    await expect(card).toBeFocused();
    await expect(card).toContainText("42");
    await expect(card.locator("div").first()).toHaveCSS("opacity", "1");
  },
});
