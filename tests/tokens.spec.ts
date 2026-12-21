import { test, expect } from "@playwright/test";
test("token atlas covers every combination and honors motion preferences", async ({
  page,
}) => {
  await page.goto("/tokens");
  const swatches = page.locator(".swatch");
  await expect(swatches).toHaveCount(1760);
  const combinations = await swatches.evaluateAll(
    (nodes) =>
      new Set(
        nodes.map((node) => {
          const style = getComputedStyle(node);
          const values = [
            "data-tx-theme",
            "data-theme",
            "data-tx-bg",
            "data-tx-texture",
          ].map((key) => node.getAttribute(key));
          if (
            !style.getPropertyValue("--tx-accent") ||
            (values[2] !== "solid" && style.backgroundImage === "none") ||
            (values[3] !== "none" &&
              getComputedStyle(node, "::before").backgroundImage === "none")
          )
            throw Error(values.join(" "));
          return values.join("/");
        }),
      ).size,
  );
  expect(combinations).toBe(1760);
  await expect(
    page.locator('[data-tx-theme="mono"][data-theme="dark"]').first(),
  ).toHaveCSS("color", "rgb(255, 255, 255)");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(
    await page.evaluate(() => document.getAnimations().length),
  ).toBeGreaterThan(0);
  await page.evaluate(() => (document.documentElement.dataset.motion = "off"));
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => delete document.documentElement.dataset.motion);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
