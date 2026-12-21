import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("split-flap", {
  async ready(root) {
    const board = root.locator("p[aria-hidden]");
    await board.scrollIntoViewIfNeeded();
    await expect(board).toHaveText(/DEPARTING\s*18:45/);
  },
  async interact(root) {
    await root.getByRole("button").click();
    await expect(root.getByRole("status")).toHaveText("BOARDING GATE 7");
  },
  async keyboard(root) {
    const button = root.getByRole("button");
    await button.press("Space");
    await expect(root.getByRole("status")).toHaveText("BOARDING GATE 7");
    await button.press("Enter");
    await expect(root.getByRole("status")).toHaveText("ON TIME");
  },
});
