import { expect, type Page } from "@playwright/test";
declare global {
  interface Window {
    txMotionSample: () => {
      recentFrames: number;
      intervals: number;
      animations: number;
    };
  }
}
export async function monitorMotion(page: Page) {
  await page.addInitScript(() => {
    const browser: Window = window;
    const frames: number[] = [];
    const active = new Set<number>();
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) =>
      raf((time) => {
        frames.push(performance.now());
        callback.call(window, time);
      });
    const interval = browser.setInterval.bind(window);
    browser.setInterval = (
      handler: TimerHandler,
      delay?: number,
      ...args: unknown[]
    ) => {
      const id = interval(handler, delay, ...args);
      active.add(id);
      return id;
    };
    // Timeout and interval IDs share a pool and either API can cancel them.
    for (const key of ["clearInterval", "clearTimeout"] as const) {
      const clear = browser[key].bind(window);
      browser[key] = (id?: number) => {
        if (id !== undefined) active.delete(id);
        clear(id);
      };
    }
    window.txMotionSample = () => {
      const since = performance.now() - 500;
      return {
        recentFrames: frames.filter((time) => time >= since).length,
        intervals: active.size,
        animations: document.getAnimations().length,
      };
    };
  });
}
export async function assertReducedMotion(page: Page) {
  await page.waitForLoadState("load");
  await page.waitForTimeout(1000);
  for (const frame of page.frames()) {
    const sample = await frame.evaluate(() => window.txMotionSample());
    expect(sample, "Reduced motion in " + frame.url()).toEqual({
      recentFrames: 0,
      intervals: 0,
      animations: 0,
    });
  }
}
