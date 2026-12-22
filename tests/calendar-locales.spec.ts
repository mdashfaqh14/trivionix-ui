import { test, expect } from "@playwright/test";
for (const locale of ["en-IN", "en-US", "de-DE"]) {
  test.describe(locale, () => {
    test.use({ locale, timezoneId: "UTC" });
    for (const kind of ["react", "html"])
      test(kind + " calendar labels, bounds and picker", async ({ page }) => {
        await page.clock.setFixedTime(new Date("2027-06-19T10:00:00Z"));
        const expected = await page.evaluate(() => {
          const iso = new Date("2027-06-19T00:00:00Z");
          const first = new Date(
            navigator.language === "de-DE" ? "2027-06-14" : "2027-06-13",
          );
          return {
            day: iso.toLocaleDateString(undefined, { dateStyle: "full" }),
            trigger: iso.toLocaleDateString(undefined, { dateStyle: "medium" }),
            short: first.toLocaleDateString(undefined, { weekday: "short" }),
            long: first.toLocaleDateString(undefined, { weekday: "long" }),
          };
        });
        for (const slug of ["calendar", "date-picker"]) {
          await page.goto("/preview/" + kind + "/" + slug);
          const root =
            kind === "react"
              ? page.locator("[data-instance]")
              : page.frameLocator("iframe").locator("body");
          const primary = root.locator('[data-example="0"]'),
            limited = root.locator('[data-example="3"]');
          const picker = slug === "date-picker";
          if (picker) await primary.getByRole("button").click();
          const day = primary.getByRole("button", {
            name: expected.day,
            exact: true,
          });
          await expect(day).toHaveAttribute("aria-current", "date");
          const heading = primary.locator("abbr").first();
          await expect(heading).toHaveText(expected.short);
          await expect(heading).toHaveAttribute("title", expected.long);
          await day.click();
          if (picker) {
            await expect(primary.getByRole("button")).toHaveText(
              expected.trigger,
            );
            await limited.getByRole("button").click();
          }
          const field = (n: number) =>
            limited.locator('[data-iso="2027-06-' + n + '"]');
          for (const n of [11, 13, 20]) await expect(field(n)).toBeDisabled();
          await field(12).press("ArrowRight");
          await expect(field(14)).toBeFocused();
          await field(14).press("ArrowLeft");
          await expect(field(12)).toBeFocused();
          await field(12).press("ArrowLeft");
          await expect(field(12)).toBeFocused();
          await field(19).press("ArrowRight");
          await expect(field(19)).toBeFocused();
        }
      });
  });
}
