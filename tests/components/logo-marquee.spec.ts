import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("logo-marquee", {
  async interact(root) {
    const viewport = root.getByRole("group");
    await viewport.hover();
    await expect(viewport.locator("ul").first()).toHaveCSS(
      "animation-play-state",
      "paused",
    );
  },
  async keyboard(root) {
    const viewport = root.getByRole("group");
    await viewport.focus();
    await expect(viewport).toBeFocused();
    await expect(viewport.locator("ul").first()).toHaveCSS(
      "animation-play-state",
      "paused",
    );
    await expect(viewport.getByRole("list")).toHaveCount(1);
  },
});
