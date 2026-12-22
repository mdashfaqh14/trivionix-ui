import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("avatar", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(13);
    const primary = root.locator('[data-example="0"]');
    const roster = primary.getByRole("button", {
      name: "Aster Vale, Mira Fern and 2 more",
    });
    await roster.click();
    await expect(primary.getByRole("listitem")).toHaveCount(4);
    await expect(primary.getByText("Sol Reed")).toBeVisible();
    const stack = root.locator('[data-example="1"]');
    await expect(
      stack.getByRole("group", { name: "Aster Vale, Mira Fern and 2 more" }),
    ).toBeVisible();
    await expect(stack.getByRole("button")).toHaveCount(0);
    const single = root.locator('[data-example="2"]');
    await expect(single.getByRole("img", { name: "Aster Vale" })).toBeVisible();
    await expect(single.getByRole("button")).toHaveCount(0);
    const fallback = root.locator('[data-example="12"]');
    await fallback.scrollIntoViewIfNeeded();
    await expect(fallback.locator("img")).toHaveJSProperty("hidden", true);
    await expect(fallback.getByText("AV")).toBeVisible();
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const trigger = primary.getByRole("button");
    await trigger.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await trigger.press("Escape");
    await expect(primary.getByRole("list")).toBeHidden();
  },
});
