import { globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parse } from "postcss";
import { write } from "./catalog";
import { basename, dirname } from "node:path";
// Keep downloaded documents portable, including the Latin font files and licenses.
const fonts = readFileSync("app/fonts.css", "utf8").replace(
  /url\("\.\.\/node_modules\/(@fontsource-variable\/[^"]+)"\)/g,
  (_, file) =>
    'url("data:font/woff2;base64,' +
    readFileSync("node_modules/" + file).toString("base64") +
    '")',
);
const licenses = ["inter-tight", "jetbrains-mono"]
  .map((name) =>
    readFileSync(
      "node_modules/@fontsource-variable/" + name + "/LICENSE",
      "utf8",
    ),
  )
  .join("\n");
const css =
  "/*" +
  licenses +
  "*/\n" +
  fonts +
  readFileSync("registry/lib/tx-tokens.css", "utf8");
// Extract shared rules once. The browser adds only the selected decorations
// and resolves both palettes from the same settings as the live preview.
const rules: Record<string, string> = { base: "" };
for (const node of parse(readFileSync("registry/lib/tx-tokens.css", "utf8"))
  .nodes) {
  let key = "base";
  if (node.type === "rule") {
    if (node.selector.includes("[data-tx-theme=")) continue;
    const match = node.selector.match(/data-tx-(bg|texture)="([^"]+)"/);
    if (match) key = match[1] + "-" + match[2];
  } else if (node.type === "atrule") {
    if (node.name === "keyframes" && node.params === "tx-aurora")
      key = "bg-aurora";
    else if (node.name !== "media" || !node.params.includes("reduced-motion"))
      continue;
  } else continue;
  rules[key] = (rules[key] ?? "") + node.toString() + "\n";
}
write("app/site/decorations.json", rules);
const marker = "<!-- tx:tokens -->";
for (const file of globSync("registry/**/index.html")) {
  let html = readFileSync(file, "utf8");
  if (html.includes("<!-- tx:table-style -->")) {
    const table = readFileSync("registry/primitives/table/index.html", "utf8");
    const style = table.match(/<style data-table>[\s\S]*?<\/style>/)?.[0];
    const script = table.match(/<script data-table>[\s\S]*?<\/script>/)?.[0];
    if (!style || !script || !html.includes("<!-- tx:table-script -->"))
      throw Error("Missing shared table implementation");
    html = html
      .replace("<!-- tx:table-style -->", () => style)
      .replace("<!-- tx:table-script -->", () => script);
  }
  // Inline the same calendar in both full and single-preset exports.
  if (html.includes("<!-- tx:calendar-style -->")) {
    const calendar = readFileSync(
      "registry/primitives/calendar/index.html",
      "utf8",
    );
    const style = calendar.match(/<style data-calendar>[\s\S]*?<\/style>/)?.[0];
    const script = calendar
      .split("/* calendar:start */")[1]
      ?.split("/* calendar:end */")[0];
    if (
      !style ||
      !script ||
      !calendar.includes("/* calendar:end */") ||
      !html.includes("/* tx:calendar */")
    ) {
      throw Error("Missing reusable calendar styles or script");
    }
    html = html
      .replace("<!-- tx:calendar-style -->", () => style)
      .replace("/* tx:calendar */", () => script);
  }
  if (
    html.split(marker).length !== 2 ||
    /--tx-[\w-]+\s*:|tx-tokens\.css/i.test(html)
  ) {
    throw Error(
      file +
        " must include exactly one " +
        marker +
        " and no token definitions",
    );
  }
  const slug = basename(dirname(file));
  mkdirSync("public/html", { recursive: true });
  writeFileSync("public/html/" + slug + ".template", html);
  writeFileSync(
    "public/html/" + slug + ".html",
    html.replace(marker, () => "<style>\n" + css + "</style>"),
  );
}
