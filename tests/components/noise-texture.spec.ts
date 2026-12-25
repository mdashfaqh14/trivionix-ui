import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("noise-texture", {
  effect: true,
  async interact(root) {
    const art = root.locator("[data-effect]"),
      button = root.getByRole("button", { name: "Try a softer proof" });
    await expect(art).toHaveCSS("opacity", "0.96");
    await expect(art.locator("feTurbulence")).toHaveCount(1);
    const id = await art.locator("filter").getAttribute("id");
    await expect(art.locator("rect")).toHaveAttribute(
      "filter",
      "url(#" + id + ")",
    );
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
