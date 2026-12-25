import { expect, type Page, type Locator } from "@playwright/test";

// Sample browser output, including masks, filters, SVG and composited scrims.
// Hiding the glyph paint keeps the original wrapping, button fill and layout.
export async function checkPaint(scene: Locator, staticFrame = false) {
  await expect(scene).toBeVisible();
  const layer = scene.locator("[data-effect]");
  await expect(layer).toHaveAttribute("aria-hidden", "true");
  await expect(layer).toHaveCSS("pointer-events", "none");
  const samples = await scene.evaluate(async (root) => {
    await document.fonts.ready;
    const box = root.getBoundingClientRect();
    const samples: { x: number; y: number; ink: number[]; label: string }[] =
      [];
    const context = document.createElement("canvas").getContext("2d")!;
    const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (nodes.nextNode()) {
      const node = nodes.currentNode,
        el = node.parentElement!,
        label = node.textContent!.trim();
      if (
        !label ||
        el.closest("style,script,[aria-hidden=true]") ||
        !el.checkVisibility({ checkVisibilityCSS: true })
      )
        continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const rects = Array.from(range.getClientRects()).filter(
        (r) => r.width > 0 && r.height > 0,
      );
      if (!rects.length) continue;
      const style = getComputedStyle(el);
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = style.webkitTextFillColor || style.color;
      context.fillRect(0, 0, 1, 1);
      const ink = Array.from(context.getImageData(0, 0, 1, 1).data);
      for (
        let parent: HTMLElement | null = el;
        parent;
        parent = parent.parentElement
      )
        ink[3] *= Number(getComputedStyle(parent).opacity);
      for (const t of [0.15, 0.5, 0.85]) {
        const r = rects[Math.floor(t * rects.length)];
        samples.push({
          x: r.left - box.left + t * r.width,
          y: r.top - box.top + r.height / 2,
          ink,
          label,
        });
      }
    }
    return samples;
  });
  expect(samples.length, "effect copy").toBeGreaterThan(0);
  const save = await scene.evaluateHandle((root) => {
    const style = document.createElement("style");
    style.textContent =
      "[data-effect-scene],[data-effect-scene] *{-webkit-text-fill-color:transparent!important;text-shadow:none!important}";
    root.append(style);
    return style;
  });
  const shot = async () =>
    (await scene.screenshot({ scale: "css" })).toString("base64");
  try {
    const painted = await shot();
    let empty = "";
    if (staticFrame) {
      const before = await layer.evaluate((el) => {
        const previous = el.getAttribute("style");
        (el as HTMLElement).style.setProperty(
          "visibility",
          "hidden",
          "important",
        );
        return previous;
      });
      try {
        empty = await shot();
      } finally {
        await layer.evaluate(
          (el, prev) =>
            prev === null
              ? el.removeAttribute("style")
              : el.setAttribute("style", prev),
          before,
        );
      }
    }
    const { worst, changed } = await scene.evaluate(
      async (_, { painted, empty, samples }) => {
        async function decode(data: string) {
          const image = new Image();
          image.src = "data:image/png;base64," + data;
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const ctx = canvas.getContext("2d")!;
          ctx.drawImage(image, 0, 0);
          return ctx.getImageData(0, 0, image.width, image.height);
        }
        const { data, width } = await decode(painted);
        let changed = 0;
        if (empty) {
          const bg = (await decode(empty)).data;
          for (let i = 0; i < data.length; i += 4)
            if (
              Math.max(
                ...[0, 1, 2].map((j) => Math.abs(data[i + j] - bg[i + j])),
              ) > 3
            )
              changed++;
        }
        const lum = (c: number[]) =>
          c.reduce((sum, channel, i) => {
            const n = channel / 255;
            return (
              sum +
              [0.2126, 0.7152, 0.0722][i] *
                (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
            );
          }, 0);
        const ratios = samples.map(({ x, y, ink, label }) => {
          const offset = 4 * (Math.floor(y) * width + Math.floor(x)),
            bg = Array.from(data.slice(offset, offset + 3));
          const a = lum(bg),
            b = lum(bg.map((v, i) => v + ((ink[i] - v) * ink[3]) / 255));
          return {
            x,
            y,
            label,
            ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
          };
        });
        return {
          worst: ratios.sort((a, b) => a.ratio - b.ratio)[0],
          changed: (changed * 4) / data.length,
        };
      },
      { painted, empty, samples },
    );
    expect(
      worst.ratio,
      "painted contrast " + JSON.stringify(worst),
    ).toBeGreaterThanOrEqual(4.5);
    if (staticFrame)
      expect(changed, "blank reduced-motion frame").toBeGreaterThan(0.01);
  } finally {
    await save.evaluate((el) => el.remove());
    await save.dispose();
  }
}

export async function checkEffects(roots: Locator[], staticFrame = false) {
  for (const root of roots) {
    const scenes = root.locator("[data-effect-scene]");
    await expect(scenes.first()).toBeVisible();
    for (const scene of await scenes.all())
      await checkPaint(scene, staticFrame);
  }
}

export async function checkIdle(page: Page, hidden = false) {
  if (hidden) {
    for (const frame of page.frames())
      await frame.evaluate(() => {
        Object.defineProperty(document, "hidden", {
          configurable: true,
          value: true,
        });
        Object.defineProperty(document, "visibilityState", {
          configurable: true,
          value: "hidden",
        });
        document.dispatchEvent(new Event("visibilitychange"));
      });
  } else {
    const left = await page.evaluate(() => {
      const spacer = document.createElement("div");
      spacer.style.height = "200vh";
      document.body.append(spacer);
      window.scrollTo(0, document.documentElement.scrollHeight);
      return Array.from(document.querySelectorAll("[data-instance]")).every(
        (el) => el.getBoundingClientRect().bottom < 0,
      );
    });
    expect(left, "scroll all instances out of view").toBe(true);
  }
  // Allow intersection delivery, then measure a full 500 ms without polling via rAF.
  await page.waitForTimeout(900);
  for (const frame of page.frames()) {
    const sample = await frame.evaluate(() => ({
      frames: window.txMotionSample().recentFrames,
      running: document.getAnimations().filter((a) => a.playState === "running")
        .length,
    }));
    expect(sample, hidden ? "hidden document" : "offscreen effect").toEqual({
      frames: 0,
      running: 0,
    });
  }
}
