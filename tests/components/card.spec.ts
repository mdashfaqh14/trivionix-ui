import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("card", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByRole("link")).toHaveCount(0);
    await expect(primary.locator("header")).toHaveText("Route study");
    const card = root.locator('[data-example="1"] article'),
      a = card.getByRole("link", { name: "Open field notes" });
    await expect(a).toHaveAttribute("href", "#island");
    await expect(a.locator("button,a")).toHaveCount(0);
    await a.evaluate((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        el.setAttribute("data-hit", "yes");
      }),
    );
    await card.click({ position: { x: 20, y: 22 } });
    await expect(a).toHaveAttribute("data-hit", "yes");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    await expect(primary.locator("article")).toBeVisible();
    const a = root.getByRole("link");
    await a.evaluate((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        el.setAttribute("data-hit", "yes");
      }),
    );
    await a.focus();
    await a.press("Enter");
    await expect(a).toHaveAttribute("data-hit", "yes");
  },
});
