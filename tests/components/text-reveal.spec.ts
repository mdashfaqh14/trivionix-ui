import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("text-reveal", {
  async ready(root) {
    const heading = root.locator("h2");
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
  },
  async interact(root) {
    await root.getByRole("button").click();
    await expect(root.locator("h2")).toContainText(
      "Interfaces should feel built",
    );
    await expect
      .poll(() =>
        root
          .locator("h2")
          .evaluate((el) => el.getAnimations({ subtree: true }).length),
      )
      .toBeGreaterThan(0);
  },
  async keyboard(root) {
    const replay = root.getByRole("button");
    await replay.press("Enter");
    await expect(replay).toBeFocused();
    await expect(root.locator("h2")).toContainText("generated");
  },
});
