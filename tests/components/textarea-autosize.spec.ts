import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("textarea-autosize", {
  async interact(root) {
    const field = root.getByRole("textbox");
    const height = () => field.evaluate((e) => e.clientHeight);
    const initial = await height();
    await field.fill("a\nb\nc\nd");
    await expect.poll(height).toBeGreaterThan(initial);
    await expect(root.locator("output")).toHaveText("7 / 240");
    await field.fill("");
    await expect.poll(height).toBe(initial);
  },
  async keyboard(root) {
    const field = root.getByRole("textbox");
    await field.press("Control+a");
    await field.press("n");
    await field.press("Enter");
    await expect(root.locator("output")).toHaveText("2 / 240");
  },
});
