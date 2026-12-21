import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("command-palette", {
  async interact(root) {
    await root.getByRole("button").click();
    await root.getByRole("combobox").fill("Magnetic");
    await root.getByRole("option", { name: /Magnetic button/ }).click();
    await expect(root.getByRole("status")).toHaveText("Opened Magnetic button");
    await expect(root.getByRole("dialog")).toHaveCount(0);
  },
  async keyboard(root) {
    const trigger = root.getByRole("button");
    await trigger.press("Control+k");
    const input = root.getByRole("combobox");
    await expect(input).toBeFocused();
    await input.press("ArrowDown");
    await expect(root.getByRole("option").nth(1)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await input.press("Enter");
    await expect(root.getByRole("status")).toHaveText("Opened Magnetic button");
    await expect(trigger).toBeFocused();
  },
});
