import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("animated-tabs", {
  async interact(root) {
    await root.getByRole("tab", { name: "Performance" }).click();
    await expect(root.getByRole("tabpanel")).toContainText(
      "Transform-only motion",
    );
  },
  async keyboard(root) {
    const tabs = root.getByRole("tab");
    await tabs.first().press("ArrowLeft");
    await expect(tabs.last()).toBeFocused();
    await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
    await tabs.last().press("Home");
    await expect(tabs.first()).toBeFocused();
  },
});
