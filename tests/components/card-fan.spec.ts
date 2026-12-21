import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("card-fan", {
  async interact(root) {
    const nav = root.getByRole("navigation");
    await nav.hover();
    const cards = nav.getByRole("listitem");
    await expect(cards).toHaveCount(4);
    await expect
      .poll(() =>
        cards.evaluateAll(
          (nodes) =>
            nodes.at(-1)!.getBoundingClientRect().left -
            nodes[0].getBoundingClientRect().left,
        ),
      )
      .toBeGreaterThan(90);
    await nav.evaluate(async (el) => {
      await Promise.all(
        el.getAnimations({ subtree: true }).map((a) => a.finished),
      );
    });
    expect(
      await nav.evaluate((el) => {
        const box = el.getBoundingClientRect();
        return Array.from(el.querySelectorAll("li")).every((card) => {
          const r = card.getBoundingClientRect();
          return r.left >= box.left && r.right <= box.right;
        });
      }),
    ).toBe(true);
  },
  async keyboard(root) {
    const links = root.getByRole("link");
    await links.first().press("Tab");
    await expect(links.nth(1)).toBeFocused();
    await expect(links.nth(1)).toHaveAttribute("href", "#obsidian");
  },
});
