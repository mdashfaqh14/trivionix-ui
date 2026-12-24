import { expect, test } from "@playwright/test";
import config from "../playwright.config";

test.use({
  launchOptions: {
    ...config.use?.launchOptions,
    ignoreDefaultArgs: ["--hide-scrollbars"],
  },
});
for (const kind of ["react", "html"]) {
  test(
    kind +
      " nested dialogs keep the scrollbar gutter and restore the page after the last close",
    async ({ page }) => {
      await page.goto(
        kind === "react" ? "/preview/react/dialog" : "/html/dialog.html",
      );
      const opener = page.getByRole("button", { name: "Read notes" }).first();
      await expect(opener).toBeVisible();
      await page.evaluate(() => {
        document.body.style.minHeight = "200vh";
        document.body.style.overflow = "visible";
        const marker = document.createElement("div");
        marker.id = "measure";
        marker.style.cssText = "width:100px;height:1px;margin:auto";
        document.body.append(marker);
      });
      const measure = () =>
        page.evaluate(() => {
          const root = document.documentElement;
          return {
            x: document.querySelector("#measure")!.getBoundingClientRect().left,
            root: root.style.overflow,
            body: document.body.style.overflow,
            gutter: root.style.scrollbarGutter,
          };
        });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollHeight > innerHeight,
        ),
      ).toBe(true);
      const baseline = await measure();
      const locked = {
        x: baseline.x,
        root: "hidden",
        body: "hidden",
        gutter: "stable",
      };
      await opener.click();
      await expect.poll(measure).toEqual(locked);
      const inner = page.getByRole("button", { name: "Read advisory" });
      await inner.click();
      await expect(
        page.getByRole("dialog", { name: "Trail advisory" }),
      ).toBeVisible();
      await expect.poll(measure).toEqual(locked);
      await page.getByRole("button", { name: "Back" }).click();
      await expect(inner).toBeFocused();
      await expect.poll(measure).toEqual(locked);
      await page.getByRole("button", { name: "Close" }).click();
      await expect(opener).toBeFocused();
      await expect.poll(measure).toEqual(baseline);
    },
  );
}
