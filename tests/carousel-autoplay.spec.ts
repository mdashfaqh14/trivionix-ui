import { test, expect } from "@playwright/test";
for (const kind of ["react", "html"]) {
  test(
    kind + " rotation pauses on hover, focus and motion changes",
    async ({ page }) => {
      await page.clock.install();
      await page.goto(
        kind === "react" ? "/preview/react/carousel" : "/html/carousel.html",
      );
      const auto = page.locator('[data-example="1"]').first(),
        manual = page.locator('[data-example="0"]').first();
      await expect(auto.getByRole("button", { name: "Pause" })).toBeVisible();
      await expect(
        auto.locator('[role="tabpanel"][aria-hidden="true"]'),
      ).toHaveCount(2);
      const current = auto.getByRole("tab", { selected: true });
      await page.mouse.move(1, 1);
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Blue heron");
      await expect(
        manual.getByRole("tab", { selected: true }),
      ).toHaveAccessibleName("Grassland");
      await auto.hover();
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Blue heron");
      await current.focus();
      await page.mouse.move(1, 1);
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Blue heron");
      await manual.getByRole("tab").first().focus();
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Sand martin");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(auto.locator("[data-play]")).toBeDisabled();
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Sand martin");
      await page.evaluate(
        () => (document.documentElement.dataset.motion = "off"),
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.clock.fastForward(8500);
      await expect(current).toHaveAccessibleName("Sand martin");
    },
  );
}
