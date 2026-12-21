import { globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
const marker = "<!-- tx:tokens -->";
for (const file of globSync("registry/**/index.html")) {
  const html = readFileSync(file, "utf8");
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
  writeFileSync(
    "public/html/" + slug + ".html",
    html.replace(marker, () => "<style>\n" + css + "</style>"),
  );
}
