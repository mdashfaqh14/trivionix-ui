import { globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname } from "node:path";
const css = readFileSync("registry/lib/tx-tokens.css", "utf8");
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
