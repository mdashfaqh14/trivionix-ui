import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { themes } from "../registry/lib/tx-theme-provider";
const css = parse(readFileSync("registry/lib/tx-tokens.css", "utf8"));
function luminance(value: string) {
  if (!/^#[a-f0-9]{6}$/i.test(value))
    throw Error("Expected six-digit hex token, got " + value);
  return [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => {
    const c = parseInt(value.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return sum + w * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}
const pairs = [
  ["ink", "canvas", 7],
  ["ink", "surface", 7],
  ["muted", "canvas", 4.5],
  ["muted", "surface", 4.5],
  ["accent-ink", "accent", 4.5],
  ["accent", "canvas", 3],
] as const;
const rows = [];
for (const theme of themes)
  for (const mode of ["light", "dark"]) {
    const selector =
      '[data-tx-theme="' +
      theme +
      '"]' +
      (mode === "dark" ? '[data-theme="dark"]' : "");
    const colors: Record<string, string> = {};
    css.walkRules((rule) => {
      if (rule.selectors.includes(selector))
        rule.walkDecls(/^--tx-/, (d) => {
          colors[d.prop.slice(5)] = d.value;
        });
    });
    const ratios: Record<string, string> = {};
    for (const [a, b, min] of pairs) {
      const x = luminance(colors[a]),
        y = luminance(colors[b]);
      const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      ratios[a + "/" + b] = ratio.toFixed(2);
      if (ratio < min) {
        console.error(theme, mode, a, b, ratio, "below", min);
        process.exitCode = 1;
      }
    }
    rows.push({ theme, mode, ...ratios });
  }
console.table(rows);
