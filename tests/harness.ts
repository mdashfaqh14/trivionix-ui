import { checkEffects, checkIdle } from "./effects";
import { monitorMotion, assertReducedMotion } from "./motion";
import {
  chromium,
  test,
  expect,
  type Page,
  type Locator,
} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
let noted = false;
type Action = (root: Locator, page: Page) => Promise<void>;
type ComponentSpec = {
  effect?: boolean;
  overlay?: boolean;
  openOverlay?: Action;
  ready?: Action;
  interact: Action;
  keyboard: Action;
};
async function assertOverlay(root: Locator, page: Page, open?: Action) {
  const example = root.locator('[data-example="0"]');
  const sentinel = await example.evaluateHandle((section) => {
    // Paint containment also clips fixed descendants outside the top layer.
    Object.assign(section.style, { overflow: "hidden", contain: "paint" });
    const after = document.createElement("span");
    after.style.cssText = "display:block;width:1px;height:1px";
    section.append(after);
    return after;
  });
  const position = () =>
    sentinel.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return [box.x + scrollX, box.y + scrollY];
    });
  const before = await position();
  if (open) await open(example, page);
  else await example.locator('[role="combobox"],button').first().click();
  const panel = example
    .locator("[data-tx-floating]:visible,dialog[open]:visible")
    .first();
  await expect(panel).toBeVisible();
  await expect
    .poll(() =>
      panel.evaluate((el) => {
        const { top, bottom, left, right, width, height } =
          el.getBoundingClientRect();
        const margin = el.matches("dialog") ? 0 : 8;
        const hit = document.elementFromPoint(
          left + width / 2,
          top + height / 2,
        );
        return {
          visible: width > 0 && height > 0 && el.contains(hit),
          inside:
            left >= margin - 0.5 &&
            top >= margin - 0.5 &&
            right <= innerWidth - margin + 0.5 &&
            bottom <= innerHeight - margin + 0.5,
        };
      }),
    )
    .toEqual({ visible: true, inside: true });
  expect(await position()).toEqual(before);
  await sentinel.dispose();
}
async function noOverflow(page: Page) {
  for (const frame of page.frames()) {
    expect(
      await frame.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      frame.url(),
    ).toBe(true);
  }
}
export function runComponentSuite(slug: string, spec: ComponentSpec) {
  const full: string[] | undefined = process.env.TX_FULL_SLUGS
    ? JSON.parse(process.env.TX_FULL_SLUGS)
    : undefined;
  for (const kind of ["react", "html"])
    for (const width of [360, 768, 1440])
      for (const mode of ["light", "dark"])
        for (const theme of ["trivionix", "obsidian", "aurora"]) {
          if (
            full &&
            !full.includes(slug) &&
            !(process.env.TX_SHARED_CHANGED === "true"
              ? width === 1440 && mode === "light" && theme === "trivionix"
              : kind === "react" &&
                width === 1440 &&
                mode === "light" &&
                theme === "trivionix")
          )
            continue;
          test.describe([slug, kind, width, mode, theme].join(" "), () => {
            test.use({ viewport: { width, height: 900 } });
            test("component contract", async ({ page }) => {
              const errors: string[] = [];
              page.on("pageerror", (e) => errors.push(e.message));
              page.on("console", (msg) => {
                if (msg.type() === "error") errors.push(msg.text());
              });
              const url =
                "/preview/" +
                kind +
                "/" +
                slug +
                "?" +
                new URLSearchParams({ mode, theme, count: "2" });
              if (spec.effect) await monitorMotion(page);
              await page.goto(url);
              const instances = page.locator("[data-instance]");
              await expect(instances).toHaveCount(2);
              const roots = [0, 1].map((i) =>
                kind === "html"
                  ? instances.nth(i).frameLocator("iframe").locator("body")
                  : instances.nth(i),
              );
              for (const root of roots)
                await expect(root.locator(":scope > *").first()).toBeAttached();
              if (spec.ready)
                for (const root of roots) await spec.ready(root, page);
              await noOverflow(page);
              const { violations } = await new AxeBuilder({ page }).analyze();
              expect(
                violations.filter((v) =>
                  ["critical", "serious"].includes(v.impact ?? ""),
                ),
              ).toEqual([]);
              if (spec.effect) await checkEffects(roots);
              const executable =
                test.info().project.use.launchOptions?.executablePath;
              if (executable && executable !== chromium.executablePath()) {
                if (!noted)
                  console.info(
                    "Skipping visual comparisons: using external Chromium at " +
                      executable +
                      ". Snapshots require Playwright’s bundled Chromium.",
                  );
                noted = true;
              } else if (theme === "trivionix") {
                await Promise.all(
                  page.frames().map((frame) =>
                    frame.evaluate(async () => {
                      await document.fonts.ready;
                    }),
                  ),
                );
                await expect(page).toHaveScreenshot(
                  [slug, kind, width, mode].join("-") + ".png",
                  {
                    fullPage: true,
                    maxDiffPixelRatio: 0.01,
                    animations: "disabled",
                  },
                );
              }
              for (const root of roots) {
                await root.hover();
                await noOverflow(page);
                await spec.interact(root, page);
                await noOverflow(page);
              }
              if (spec.effect) await checkIdle(page);
              await page.reload();
              await spec.keyboard(roots[0], page);
              if (spec.overlay && (width === 360 || width === 1440)) {
                await page.reload();
                await assertOverlay(roots[0], page, spec.openOverlay);
              }
              if (spec.effect) await checkIdle(page, true);
              else await monitorMotion(page);
              await page.emulateMedia({ reducedMotion: "reduce" });
              await page.reload();
              await assertReducedMotion(page);
              if (spec.effect) await checkEffects(roots, true);
              expect(errors).toEqual([]);
            });
          });
        }
}
