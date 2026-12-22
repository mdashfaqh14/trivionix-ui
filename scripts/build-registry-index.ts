import { globSync, readFileSync, writeFileSync } from "node:fs";
import { parse } from "node:path";
import { catalog, write } from "./catalog";
const homepage = process.env.REGISTRY_ORIGIN ?? "http://localhost:3000";
const url = (name: string) => new URL("/r/" + name + ".json", homepage).href;
const libs = globSync("registry/lib/*.{ts,tsx,css}")
  .sort()
  .map((path) => {
    const { name, base } = parse(path);
    return {
      name,
      type: "registry:lib",
      files: [{ path, type: "registry:lib", target: "registry/lib/" + base }],
      registryDependencies:
        name === "tx-theme-provider" ? [url("tx-tokens")] : [],
    };
  });
const entries = catalog();
const items = entries.map(({ slug, file, meta }) => {
  const source = readFileSync(file, "utf8");
  const required = libs.filter(
    ({ name }) =>
      name === "tx-tokens" || source.includes("registry/lib/" + name),
  );
  // Keep relative imports between composed primitives intact after installation.
  const nested = ["calendar", "date-picker", "table", "data-table"].includes(
    slug,
  );
  const dependencies = required.map(({ name }) => url(name));
  if (slug === "date-picker") dependencies.push(url("calendar"));
  if (slug === "data-table") dependencies.push(url("table"));
  return {
    name: slug,
    type: "registry:component",
    title: meta.title,
    description: meta.summary ?? meta.description,
    dependencies: meta.dependencies ?? [],
    registryDependencies: dependencies,
    files: [
      {
        path: file,
        type: "registry:component",
        target:
          "components/trivionix/" + slug + (nested ? "/component.tsx" : ".tsx"),
      },
    ],
  };
});
write("registry.json", {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "trivionix",
  homepage,
  items: [...libs, ...items],
});
// Static imports let Next bundle only registered demos, with no user-controlled import paths.
const lines = entries.map(
  ({ dir, slug }) =>
    JSON.stringify(slug) +
    ": {dir:" +
    JSON.stringify(dir) +
    ',load:()=>import("@/' +
    dir +
    '/demo")},',
);
writeFileSync(
  "app/preview/demos.ts",
  [
    'import type { ComponentType } from "react";',
    "export const demos: Record<string, {dir:string;load:()=>Promise<{default:ComponentType}>}> = {",
    ...lines,
    "};",
    "",
  ].join("\n"),
);
