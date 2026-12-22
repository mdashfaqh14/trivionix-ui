import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("progress", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(9);
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.click();
    await expect(primary.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "80",
    );
    const ring = root.locator('[data-example="1"]');
    await ring.getByRole("button").click();
    await expect(ring.locator("circle").last()).toHaveAttribute(
      "stroke-dashoffset",
      "20",
    );
    await expect(root.locator(".track").nth(1).locator("i")).toHaveCount(5);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Space");
    await b.press("Enter");
    await expect(primary.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
  },
});
