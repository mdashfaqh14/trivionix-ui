import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("sidebar", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(8);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Map tools" }).click();
    const panel = primary.getByRole("dialog");
    await expect(panel.getByRole("link", { name: "Trails" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await panel.getByText("Close").click();
    const rail = root.locator('[data-example="1"]');
    await rail.getByRole("button", { name: "Collapse" }).click();
    await expect(rail.locator(".rail a span").first()).toBeHidden();
    await expect(rail.getByRole("link", { name: "Saved" })).toHaveAttribute(
      "href",
      "#saved",
    );
    const inset = root.locator('[data-example="6"]');
    await inset.getByRole("button", { name: "Expand" }).click();
    await expect(inset.locator(".rail a span").first()).toHaveText("Routes");
    const auto = root.locator('[data-example="3"]');
    await expect(
      auto.locator(
        primary.page().viewportSize()!.width <= 640 ? ".sheet" : ".rail",
      ),
    ).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button", { name: "Map tools" });
    await b.focus();
    await b.press("Enter");
    await expect(primary.getByRole("dialog")).toBeVisible();
    await primary.page().keyboard.press("Escape");
    await expect(b).toBeFocused();
    const rail = root.locator('[data-example="2"]');
    await rail.getByRole("button", { name: "Expand" }).press("Space");
    await expect(
      rail.getByRole("button", { name: "Collapse" }),
    ).toHaveAttribute("aria-expanded", "true");
  },
});
