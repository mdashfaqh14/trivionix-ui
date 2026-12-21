import { test, expect } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TxTheme, themes } from "../registry/lib/tx-theme-provider";
import { monitorMotion, assertReducedMotion } from "./motion";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

test("system and inherited modes respect the nearest override for every preset", async ({
  page,
}) => {
  const markup = themes
    .map((theme) =>
      renderToStaticMarkup(createElement(TxTheme, { theme, mode: "system" })),
    )
    .join("");
  expect(markup).not.toContain("data-theme=");
  await page.goto("/tokens");
  await page.evaluate((html) => {
    const fixture = document.createElement("section");
    fixture.id = "modes";
    fixture.innerHTML = html;
    document.body.append(fixture);
  }, markup);
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    const result = await page.evaluate(() => {
      const fixture = document.getElementById("modes")!;
      const canvas = (node: Element) =>
        getComputedStyle(node).getPropertyValue("--tx-canvas").trim();
      const expected = (mode: string) =>
        Array.from(fixture.children, (child) =>
          canvas(
            document.querySelector(
              '.swatch[data-theme="' +
                mode +
                '"][data-tx-theme="' +
                child.getAttribute("data-tx-theme") +
                '"]',
            )!,
          ),
        );
      const read = () => Array.from(fixture.children, canvas);
      const system = read(),
        root = canvas(document.documentElement);
      fixture.dataset.theme = "dark";
      const inherited = read();
      document.body.dataset.theme = "dark";
      fixture.dataset.theme = "light";
      const forced = read();
      fixture.dataset.theme = "dark";
      for (const child of fixture.children)
        child.setAttribute("data-theme", "light");
      const direct = read();
      for (const child of fixture.children) child.removeAttribute("data-theme");
      delete fixture.dataset.theme;
      delete document.body.dataset.theme;
      return {
        root,
        system,
        inherited,
        forced,
        direct,
        dark: expected("dark"),
        light: expected("light"),
      };
    });
    expect(result.dark).not.toEqual(result.light);
    expect(result.root).toBe(result[colorScheme][0]);
    expect(result.system).toEqual(result[colorScheme]);
    expect(result.inherited).toEqual(result.dark);
    expect(result.forced).toEqual(result.light);
    expect(result.direct).toEqual(result.light);
  }
});

test("partial reports preserve absent metadata byte for byte", async ({}, info) => {
  const cwd = info.outputPath("partial");
  for (const slug of ["included", "absent"]) {
    const dir = cwd + "/registry/ui/" + slug;
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/component.tsx", "");
    writeFileSync(dir + "/meta.json", JSON.stringify({ slug }));
  }
  const run = () =>
    execFileSync(
      resolve("node_modules/.bin/tsx"),
      [resolve("scripts/build-meta.ts")],
      { cwd },
    );
  const read = (slug: string) =>
    readFileSync(cwd + "/registry/ui/" + slug + "/meta.json", "utf8");
  const unchanged = read("absent");
  run();
  expect(read("absent")).toBe(unchanged);
  mkdirSync(cwd + "/playwright-report");
  writeFileSync(
    cwd + "/playwright-report/results.json",
    JSON.stringify({
      suites: [
        {
          file: "components/included.spec.ts",
          title: "included",
          specs: [],
          suites: [
            {
              file: "harness.ts",
              title: "matrix",
              specs: [
                {
                  title: "sample",
                  tests: [
                    { status: "expected", results: [{ status: "passed" }] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  );
  run();
  expect(JSON.parse(read("included")).qualityCheck.passed).toBe(1);
  expect(read("absent")).toBe(unchanged);
});

for (const [kind, script] of Object.entries({
  recentFrames:
    "requestAnimationFrame(function loop(){requestAnimationFrame(loop)})",
  timeoutChains: "setTimeout(function again(){setTimeout(again,50)},50)",
  intervals: "setInterval(()=>{},60000)",
  idle: "requestAnimationFrame(()=>{});clearInterval(setInterval(()=>{},1000))",
})) {
  test("reduced motion monitor: " + kind, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await monitorMotion(page);
    await page.route("**/motion-fixture", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<script>" + script + "</script>",
      }),
    );
    await page.goto("/motion-fixture");
    if (kind === "idle") await assertReducedMotion(page);
    else
      await expect(assertReducedMotion(page)).rejects.toThrow(
        new RegExp(kind + '": [1-9]'),
      );
  });
}
