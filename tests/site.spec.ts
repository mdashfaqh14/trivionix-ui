import { test, expect } from "@playwright/test";

test("customizer controls, link and portable exports", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/customize");
  const live = page.locator(".live");
  const token = (name: string) =>
    live.evaluate(
      (el, key) =>
        getComputedStyle(el)
          .getPropertyValue("--tx-" + key)
          .trim(),
      name,
    );
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await page.getByLabel("Preset").selectOption("ocean");
  await expect(live).toHaveCSS("background-color", "rgb(236, 247, 255)");
  await button("dark").click();
  await expect(live).not.toHaveCSS("background-color", "rgb(236, 247, 255)");
  await button("light").click();
  await expect(live).toHaveCSS("background-color", "rgb(236, 247, 255)");
  await page.getByLabel("Accent", { exact: true }).fill("#ffff00");
  await expect.poll(() => token("accent")).toBe("#ffff00");
  await expect(page.getByText(/Accent text adjusted/)).toBeVisible();
  expect(await token("accent-ink")).toBe("#000000");
  await page.getByLabel("Accent 2", { exact: true }).fill("#ab00ab");
  await expect.poll(() => token("accent-2")).toBe("#ab00ab");
  await page.getByLabel("Background").selectOption("linear");
  await expect(live).toHaveCSS("background-image", /linear-gradient/);
  await page.getByRole("combobox", { name: "Texture" }).selectOption("dots");
  const texture = (key: string) =>
    live.evaluate(
      (el, key) => getComputedStyle(el, "::before").getPropertyValue(key),
      key,
    );
  await expect.poll(() => texture("background-image")).not.toBe("none");
  await page.getByLabel("Texture opacity").press("End");
  await expect.poll(() => texture("opacity")).toBe("1");
  await page.getByLabel("Radius").press("End");
  await expect.poll(() => token("radius")).toBe("28px");
  await page.getByLabel("Font pair").selectOption("editorial");
  await expect(live).toHaveCSS("font-family", /Georgia/);
  await expect(live.locator("a")).not.toHaveCSS("transition-duration", "0s");
  await page.getByLabel("Preview motion").uncheck();
  await expect(live.locator("a")).toHaveCSS("transition-duration", "0s");
  const url = page.url();
  expect(url).toContain("#theme=ocean");
  const keys = [
    "canvas",
    "ink",
    "accent",
    "accent-2",
    "accent-ink",
    "surface",
    "muted",
  ];
  const colors = await Promise.all(keys.map(token));
  await page.reload();
  await expect.poll(() => token("radius")).toBe("28px");
  expect(await Promise.all(keys.map(token))).toEqual(colors);
  expect(page.url()).toBe(url);
  const path = await page
    .getByText("shadcn theme", { exact: false })
    .getAttribute("href");
  const result = await page.request.get(path!);
  expect(await result.json()).toMatchObject({
    type: "registry:theme",
    cssVars: {
      light: { "tx-accent": "#ffff00" },
      dark: { "tx-radius": "28px" },
    },
  });
  await button("Copy CSS").click();
  await expect(button("Copied")).toBeVisible();
  const css = await page.evaluate(() => navigator.clipboard.readText());
  const blank = await context.newPage();
  await blank.addStyleTag({ content: css });
  expect(
    await blank.evaluate(
      (keys) =>
        keys.map((key) =>
          getComputedStyle(document.documentElement)
            .getPropertyValue("--tx-" + key)
            .trim(),
        ),
      keys,
    ),
  ).toEqual(colors);
});

test("gallery filters and on-demand component files", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".sample iframe").first()).toHaveCSS(
    "opacity",
    "1",
    { timeout: 15000 },
  );
  await page.getByRole("button", { name: "Blocks" }).click();
  await page.locator("summary").click();
  await page.locator(".tagbox").getByText("pricing", { exact: true }).click();
  await page.getByRole("searchbox").fill("billing");
  await expect(page.locator(".tile")).toHaveCount(1);
  await page.locator(".tile a").click();
  await expect(
    page.getByRole("heading", { name: "Safe to edit" }),
  ).toBeVisible();
  for (const [tab, pattern] of [
    ["React", "export default"],
    ["HTML", "<html"],
    ["Prompt", "pricing"],
  ] as const) {
    await page.getByRole("tab", { name: tab }).click();
    await expect(page.locator("pre")).toContainText(new RegExp(pattern, "i"));
  }
  await page.getByRole("tab", { name: "Preview" }).click();
  await page.getByRole("button", { name: "Customize" }).click();
  await page.getByLabel("Preset").selectOption("ocean");
  await expect(page.locator(".live")).toHaveCSS(
    "background-color",
    "rgb(236, 247, 255)",
  );
});

test("header choices persist and the themed component export is scoped", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/customize");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await page.getByRole("switch", { name: "Motion", exact: true }).click();
  await page.goto("/c/pricing-toggle");
  await expect(page.locator(".live")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".live")).toHaveAttribute("data-motion", "off");
  await page.getByRole("button", { name: "Customize" }).click();
  await page
    .getByRole("button", { name: "Copy component with this theme" })
    .click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("export default PricingToggle");
  expect(copied).toContain("export function ThemedPricingToggle");
  expect(copied).toContain("data-tx-custom=");
  expect(copied).toContain("--tx-accent:");
  expect(copied).not.toContain("*, *::before");
});
