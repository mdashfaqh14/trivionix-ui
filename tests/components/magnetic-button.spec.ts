import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("magnetic-button", {
  async interact(root) {
    const link = root.getByRole("link");
    await link.hover({ position: { x: 12, y: 15 } });
    await expect
      .poll(() =>
        link.evaluate(
          (el) => new DOMMatrix(getComputedStyle(el).transform).m41,
        ),
      )
      .toBeLessThan(-1);
  },
  async keyboard(root) {
    const link = root.getByRole("link");
    await link.press("Enter");
    await expect.poll(() => link.evaluate(() => location.hash)).toBe("#start");
  },
});
