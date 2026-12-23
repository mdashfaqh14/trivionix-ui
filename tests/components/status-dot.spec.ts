import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("status-dot", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(8);
    const primary = root.locator('[data-example="0"]');
    const busy = root.locator('[data-example="7"]');
    await expect(busy.getByRole("status")).toHaveText("Transmitting");
    await busy.getByRole("button").click();
    await expect(busy.getByRole("status")).toHaveText("Connected");
    await primary.getByRole("button").click();
    await expect(primary.getByRole("status")).toHaveText("Disconnected");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Space");
    await expect(primary.getByRole("status")).toHaveAttribute(
      "data-status",
      "offline",
    );
    await b.press("Enter");
    await expect(primary.getByRole("status")).toHaveText("Connected");
  },
});
