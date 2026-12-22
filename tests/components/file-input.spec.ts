import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("file-input", {
  async interact(root) {
    await expect(root.locator("[data-example]")).toHaveCount(4);
    const primary = root.locator('[data-example="0"]');
    const field = primary.locator("input");
    await field.setInputFiles({
      name: "notes.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("East camp"),
    });
    await expect(primary.locator(".preview")).toHaveText("East camp");
    await expect(primary.locator("progress")).toHaveJSProperty("value", 100);
    await primary.getByText("Remove file").click();
    await expect(field).toBeFocused();
    await primary.locator("label").evaluate((el) => {
      const data = new DataTransfer();
      data.items.add(new File(["Creek"], "map.txt", { type: "text/plain" }));
      el.dispatchEvent(
        new DragEvent("drop", { bubbles: true, dataTransfer: data }),
      );
    });
    await expect(primary.locator(".preview")).toHaveText("Creek");
  },
  async keyboard(root) {
    const primary = root.locator('[data-example="0"]');
    const pending = root.locator('[data-example="1"] input');
    await expect(pending).toHaveAttribute("aria-disabled", "true");
    await expect(pending).not.toHaveAttribute("disabled");
    await pending.focus();
    await pending.press("Enter");
    await expect(pending).toBeFocused();
    const file = primary.locator("input");
    const picker = root.page().waitForEvent("filechooser");
    await file.press("Enter");
    await (
      await picker
    ).setFiles({
      name: "trip.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("East camp"),
    });
    const remove = primary.getByText("Remove file");
    await expect(remove).toBeVisible();
    await remove.press("Space");
    await expect(file).toBeFocused();
    await expect(remove).toBeHidden();
  },
});
