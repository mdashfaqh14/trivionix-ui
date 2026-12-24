import { test, expect } from "@playwright/test";
import ts from "typescript";
import { readFileSync } from "node:fs";

test("floating helper flips, shifts, follows the anchor and releases resources", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 400 });
  await page.setContent(
    '<body style="height:1400px;margin:0"><div style="overflow:hidden;width:1px;height:1px"><button style="position:absolute;top:320px;left:240px;width:80px;height:32px">Anchor</button><div id="panel" style="width:200px;height:100px;border:none;padding:0">Panel</div></div></body>',
  );
  const { content } = JSON.parse(readFileSync("public/r/floating.json", "utf8"))
    .files[0];
  const js = ts.transpileModule(content, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;
  await page.addScriptTag({
    content:
      "const exports={};" +
      js +
      ';window.release=exports.floatPanel(document.querySelector("button"),document.querySelector("#panel"),{align:"end"})',
  });
  const panel = page.locator("#panel");
  await expect(panel).toHaveAttribute("data-placement", "top");
  expect(await panel.boundingBox()).toMatchObject({ x: 120, y: 214 });
  await page.locator("button").evaluate((el) => (el.style.width = "48px"));
  await expect.poll(async () => (await panel.boundingBox())?.x).toBe(88);
  await page.evaluate(() => scrollTo(0, 300));
  await expect(panel).toHaveAttribute("data-placement", "bottom");
  await page.setViewportSize({ width: 240, height: 200 });
  await expect.poll(async () => (await panel.boundingBox())?.x).toBe(32);
  await panel.evaluate((el) => (el.style.height = "600px"));
  await expect
    .poll(async () => {
      const box = await panel.boundingBox();
      return box && box.y + box.height;
    })
    .toBe(192);
  await page.evaluate(() =>
    (window as Window & typeof globalThis & { release(): void }).release(),
  );
  await expect(panel).not.toHaveAttribute("popover", "manual");
  await expect(panel).not.toHaveAttribute("data-tx-floating", "");
});

test("anchored panels hide offscreen and return, while pointer menus stay at the click", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 400 });
  await page.setContent(
    '<body style="height:1800px"><button id="anchor">Open</button><div id="main"><button id="item">More</button></div><div id="child">Commands</div><div id="point">At click</div></body>',
  );
  const { content } = JSON.parse(readFileSync("public/r/floating.json", "utf8"))
    .files[0];
  const js = ts.transpileModule(content, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;

  await page.addScriptTag({
    content:
      "const exports={};" +
      js +
      ';const el=id=>document.getElementById(id);exports.floatPanel(el("anchor"),el("main"));exports.floatPanel(el("item"),el("child"),{placement:"end"});exports.floatPanel(el("anchor"),el("point"),{point:{x:100,y:200}})',
  });
  const main = page.locator("#main"),
    child = page.locator("#child");
  await expect(main).toBeVisible();
  await expect(child).toBeVisible();
  await page.evaluate(() => scrollTo(0, 900));
  await expect(main).toBeHidden();
  await expect(child).toBeHidden();
  await expect(page.locator("#point")).toBeVisible();
  await page.evaluate(() => scrollTo(0, 0));
  await expect(main).toBeVisible();
  await expect(child).toBeVisible();
});
