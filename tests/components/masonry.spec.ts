import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("masonry", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByRole("link")).toHaveText([
      "Cliff",
      "Bay",
      "Falls",
      "Lake",
      "Dunes",
      "Rocks",
    ]);
    const other = root.locator('[data-example="1"]');
    await expect(other.getByRole("link")).toHaveText([
      "Pine",
      "Oak",
      "Elm",
      "Ash",
      "Alder",
      "Fir",
    ]);
    for (const [i, group] of [primary, other].entries()) {
      const list = group.getByRole("list");
      expect(
        await list.evaluate(
          (el) =>
            new Set(
              Array.from(el.children, (x) =>
                Math.round(x.getBoundingClientRect().left),
              ),
            ).size,
        ),
      ).toBe(i + 2);
    }
    const link = other.getByRole("link", { name: "Elm" });
    await link.evaluate((el) =>
      el.addEventListener("click", (e) => {
        e.preventDefault();
        el.setAttribute("data-hit", "yes");
      }),
    );
    await link.click();
    await expect(link).toHaveAttribute("data-hit", "yes");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const links = primary.getByRole("link");
    await links.first().focus();
    for (let i = 1; i < 6; i++) {
      await primary.page().keyboard.press("Tab");
      await expect(links.nth(i)).toBeFocused();
    }
  },
});
