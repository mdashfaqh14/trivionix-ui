import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("link", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const a = primary.getByRole("link");
    await expect(a).toHaveAttribute("href", "#guide");
    await a.evaluate((el) =>
      el.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          el.setAttribute("data-followed", "yes");
        },
        { once: true },
      ),
    );
    await a.click();
    await expect(a).toHaveAttribute("data-followed", "yes");
    const external = root.getByRole("link", {
      name: /Park directory.*opens in new tab/,
    });
    await expect(external).toHaveAttribute("target", "_blank");
    await expect(external).toHaveAttribute("rel", "noopener noreferrer");
    await expect(root.getByRole("link", { name: "Equipment" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const a = primary.getByRole("link");
    await a.focus();
    await a.press("Tab");
    const external = root.getByRole("link", { name: /Park directory/ });
    await expect(external).toBeFocused();
    await external.evaluate((el) =>
      el.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          el.setAttribute("data-activated", "yes");
        },
        { once: true },
      ),
    );
    await external.press("Enter");
    await expect(external).toHaveAttribute("data-activated", "yes");
  },
});
