import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("carousel", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(2);
    const primary = root.locator('[data-example="0"]');
    await primary.getByRole("button", { name: "Next slide" }).click();
    await expect(primary.getByRole("tab", { name: "Wetland" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await primary.getByRole("tab", { name: "Woodland" }).click();
    await expect(primary.getByRole("tabpanel")).toHaveText("Woodland");
    await primary.getByRole("button", { name: "Previous slide" }).click();
    await expect(primary.getByRole("tabpanel")).toHaveText("Wetland");
    const auto = root.locator('[data-example="1"]');
    await auto.getByText("Pause").click();
    await expect(auto.getByText("Play")).toBeVisible();
    await auto.getByRole("tab", { name: "Sand martin" }).click();
    await expect(auto.getByRole("tabpanel")).toHaveText("Sand martin");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const b = primary.getByRole("tab", { name: "Grassland" });
    await b.focus();
    await b.press("ArrowRight");
    await expect(primary.getByRole("tab", { name: "Wetland" })).toBeFocused();
    await primary.page().keyboard.press("End");
    await expect(primary.getByRole("tabpanel")).toHaveText("Woodland");
    await primary.page().keyboard.press("ArrowRight");
    await expect(b).toBeFocused();
  },
});
