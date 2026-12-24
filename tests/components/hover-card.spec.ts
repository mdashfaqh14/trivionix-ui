import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("hover-card", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await primary.getByText("Mira Fern").hover();
    const follow = primary.getByRole("button", { name: "Follow updates" });
    await follow.click();
    await expect(follow).toHaveAttribute("aria-pressed", "true");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByText("Mira Fern");
    await trigger.focus();
    await trigger.press("Tab");
    const follow = primary.getByText("Follow updates");
    await expect(follow).toBeFocused();
    await follow.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(follow).toBeHidden();
  },
});
