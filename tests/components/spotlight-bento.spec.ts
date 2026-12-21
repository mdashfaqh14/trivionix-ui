import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("spotlight-bento", {
  async interact(root) {
    const cells = root.getByRole("listitem");
    await expect(cells).toHaveCount(5);
    await cells.first().hover({ position: { x: 40, y: 40 } });
    await expect
      .poll(() =>
        cells.first().evaluate((el) => el.style.getPropertyValue("--mx")),
      )
      .toMatch(/px$/);
  },
  async keyboard(root) {
    const cells = root.getByRole("listitem");
    await cells.first().press("Tab");
    await expect(cells.nth(1)).toBeFocused();
    await expect(cells.nth(1)).toContainText("everywhere");
  },
});
