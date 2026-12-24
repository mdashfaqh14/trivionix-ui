import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("aspect-ratio", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    for (const [i, r] of [16 / 9, 1, 0.8].entries()) {
      const frame = root.locator('[data-example="' + i + '"] .tx-aspect-ratio');
      const box = (await frame.boundingBox())!;
      expect(box.width / box.height).toBeCloseTo(r, 2);
    }
    const link = primary.getByRole("link");
    await link.evaluate((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        el.setAttribute("data-view", "yes");
      }),
    );
    await link.click();
    await expect(link).toHaveAttribute("data-view", "yes");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const link = primary.getByRole("link");
    await link.focus();
    await link.press("Tab");
    const second = root.getByRole("link", { name: "Daybreak" });
    await expect(second).toBeFocused();
    await second.evaluate((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        el.setAttribute("data-view", "yes");
      }),
    );
    await second.press("Enter");
    await expect(second).toHaveAttribute("data-view", "yes");
  },
});
