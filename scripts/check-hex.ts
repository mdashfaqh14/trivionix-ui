import { globSync, readFileSync } from "node:fs";
const literal =
  /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\s*\(|\b(?:bg|text|border(?:-[xytrblse])?|ring(?:-offset)?|divide|from|via|to|outline|shadow|inset-shadow|inset-ring|decoration|accent|caret|fill|stroke|placeholder|drop-shadow)-(?:black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|taupe|mauve|mist|olive)-\d+)\b/i;
for (const path of globSync("registry/**/{component.tsx,index.html}")) {
  readFileSync(path, "utf8")
    .split("\n")
    .forEach((line, i) => {
      const match = line.match(literal);
      if (match) {
        console.error(path + ":" + (i + 1), match[0]);
        process.exitCode = 1;
      }
    });
}
