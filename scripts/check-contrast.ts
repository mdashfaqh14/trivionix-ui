import { contrast, pairs } from "../app/site/contrast";
import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { themes } from "../registry/lib/tx-theme-provider";
const css = parse(readFileSync("registry/lib/tx-tokens.css", "utf8"));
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
      const ratio = contrast(colors[a], colors[b]);
      ratios[a + "/" + b] = ratio.toFixed(2);
      if (ratio < min) {
        console.error(theme, mode, a, b, ratio, "below", min);
        process.exitCode = 1;
      }
    }
    rows.push({ theme, mode, ...ratios });
  }
console.table(rows);
