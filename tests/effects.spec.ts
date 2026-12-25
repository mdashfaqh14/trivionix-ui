import { test, expect } from "@playwright/test";
import { checkPaint, checkIdle } from "./effects";
import { monitorMotion } from "./motion";

test("effect sampling catches a painted low-contrast stripe and a blank static frame", async ({
  page,
}) => {
  await page.setContent(
    `<div data-effect-scene style="position:relative;background:white;color:black;width:300px;font:20px/2 monospace"><div data-effect aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(to right,white 40%,black 40% 55%,white 55%)"></div><span style="position:relative">123456789012345678901234</span></div>`,
  );
  const scene = page.locator("[data-effect-scene]");
  await expect(checkPaint(scene)).rejects.toThrow(/painted contrast/);
  await scene
    .locator("[data-effect]")
    .evaluate((el) => el.removeAttribute("style"));
  await scene
    .locator("[data-effect]")
    .evaluate((el) => ((el as HTMLElement).style.pointerEvents = "none"));
  await expect(checkPaint(scene, true)).rejects.toThrow(
    /blank reduced-motion frame/,
  );
});
test("offscreen sampling detects a runaway animation frame loop", async ({
  page,
}) => {
  await monitorMotion(page);
  await page.goto("data:text/html,<div data-instance>effect</div>");
  await page.evaluate(() =>
    requestAnimationFrame(function spin() {
      requestAnimationFrame(spin);
    }),
  );
  await expect(checkIdle(page)).rejects.toThrow(/offscreen effect/);
});
test("hidden tab sampling detects running CSS animations", async ({ page }) => {
  await monitorMotion(page);
  await page.goto(
    "data:text/html,<style>@keyframes shift{to{opacity:.4}}div{animation:shift 2s infinite}</style><div data-instance>effect</div>",
  );
  await expect(checkIdle(page, true)).rejects.toThrow(/hidden document/);
});
