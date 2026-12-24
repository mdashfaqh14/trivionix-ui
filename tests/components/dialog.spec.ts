import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("dialog", {
  overlay: true,
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByText("Edit route");
    await trigger.click();
    const panel = primary.getByRole("dialog");
    await expect(panel).toHaveAccessibleName("Route details");
    await expect
      .poll(() =>
        panel.evaluate(
          (node) => node.ownerDocument.documentElement.style.overflow,
        ),
      )
      .toBe("hidden");
    await panel.getByLabel("Route name").fill("South");
    await panel.getByText("Close").click();
    await expect(trigger).toBeFocused();
    await expect
      .poll(() =>
        trigger.evaluate(
          (node) => node.ownerDocument.documentElement.style.overflow,
        ),
      )
      .not.toBe("hidden");
    const info = root.locator('[data-example="1"]');
    await info.getByText("Read notes").click();
    await expect(info.getByRole("dialog")).toContainText("dusk");
    await info.getByText("Close").click();
    await expect(
      root.locator('[data-example="2"]').getByRole("button"),
    ).toBeDisabled();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByText("Edit route");
    await b.focus();
    await b.press("Enter");
    const close = primary.getByText("Close");
    await expect(close).toBeFocused();
    await close.press("Shift+Tab");
    const input = primary.getByLabel("Route name");
    await expect(input).toBeFocused();
    await input.press("Tab");
    await expect(close).toBeFocused();
    await close.press("Escape");
    await expect(primary.getByRole("dialog")).toHaveCount(0);
    await expect(b).toBeFocused();
  },
});
