import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { withCustomConfig } from "react-docgen-typescript";
import { catalog, write } from "./catalog";
import { themes } from "../registry/lib/tx-theme-provider";

const entries = catalog();
const parser = withCustomConfig("tsconfig.json", {
  savePropValueAsString: true,
  shouldRemoveUndefinedFromOptional: true,
});
const docs = parser.parse(entries.map((entry) => entry.file));
const props: Record<string, unknown> = {};
for (const { file, slug, dir } of entries) {
  const doc = docs.find(
    (d) =>
      d.filePath.endsWith(file) &&
      !d.displayName.startsWith("use") &&
      Object.keys(d.props).length,
  );
  if (!doc) throw Error("Missing props for " + slug);
  props[slug] = Object.values(doc.props).map((p) => ({
    name: p.name,
    type: p.type.name,
    required: p.required,
    description: p.description,
    defaultValue: p.defaultValue?.value ?? null,
  }));
  write("public/prompts/" + slug + ".json", {
    prompt: readFileSync(dir + "/prompt.md", "utf8"),
  });
}
write("app/site/props.json", props);

// Read the canonical preset declarations, never a second hand-maintained palette.
const css = parse(readFileSync("registry/lib/tx-tokens.css", "utf8"));
const palettes: Record<string, Record<string, string>> = {};
for (const theme of themes)
  for (const mode of ["light", "dark"]) {
    const selector =
      '[data-tx-theme="' +
      theme +
      '"]' +
      (mode === "dark" ? '[data-theme="dark"]' : "");
    const values: Record<string, string> = {};
    css.walkRules((rule) => {
      if (rule.selectors.includes(selector))
        rule.walkDecls(/^--tx-/, (decl) => {
          values[decl.prop] = decl.value;
        });
    });
    if (!values["--tx-accent"]) throw Error("Missing " + selector);
    palettes[theme + "-" + mode] = values;
  }
write("app/site/palettes.json", palettes);
