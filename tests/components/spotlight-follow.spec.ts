import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("spotlight-follow", {
  effect: true,
  async interact(root) {
    const art = root.locator("[data-effect]"),
      button = root.getByRole("button", { name: "Soften the light" });
    await expect(art).toHaveCSS("opacity", "0.96");
    const scene = root.locator("[data-effect-scene]");
    await scene.hover({ position: { x: 105, y: 95 } });
    await expect
      .poll(() =>
        art.evaluate((el) =>
          parseFloat((el as HTMLElement).style.getPropertyValue("--spot-x")),
        ),
      )
      .toBeCloseTo(105, 0);
    await scene.hover({ position: { x: 225, y: 105 } });
    await expect
      .poll(() =>
        art.evaluate((el) =>
          parseFloat((el as HTMLElement).style.getPropertyValue("--spot-x")),
        ),
      )
      .toBeCloseTo(225, 0);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(art).toHaveCSS("opacity", "0.58");
    await expect
      .poll(() =>
        art.evaluate((el) =>
          getComputedStyle(el).getPropertyValue("--art-cycle").trim(),
        ),
      )
      .toBe("32000ms");
  },
  async keyboard(root) {
    const button = root.getByRole("button");
    await button.focus();
    await button.press("Enter");
    await expect(root.locator("[data-effect]")).toHaveCSS("opacity", "0.58");
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await expect(button).toBeFocused();
  },
});
