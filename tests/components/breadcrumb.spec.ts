import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("breadcrumb", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(3);
    const primary = root.locator('[data-example="0"]');
    await expect(primary.getByRole("link")).toHaveCount(2);
    await primary.getByRole("button").click();
    await expect(primary.getByRole("link")).toHaveCount(4);
    await expect(primary.locator('[aria-current="page"]')).toHaveText("Survey");
    const short = root.locator('[data-example="1"]');
    await expect(short.getByRole("button")).toHaveCount(0);
    await expect(short.getByRole("link")).toHaveAttribute("href", "#books");
    const last = root.locator('[data-example="2"]');
    await last.getByRole("button").click();
    await expect(last.getByRole("link")).toHaveCount(3);
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("button");
    await b.focus();
    await b.press("Enter");
    await b.press("Tab");
    const first = primary.getByRole("link", { name: "Routes" });
    await expect(first).toBeFocused();
    await first.press("Escape");
    await expect(b).toBeFocused();
    await expect(b).toHaveAttribute("aria-expanded", "false");
  },
});
