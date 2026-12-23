import { globSync, readFileSync, writeFileSync } from "node:fs";
import { parse, relative } from "node:path";
import { compositions } from "./composition";
import { catalog, write } from "./catalog";
const homepage = process.env.REGISTRY_ORIGIN ?? "http://localhost:3000";
const url = (name: string) => new URL("/r/" + name + ".json", homepage).href;
const styles = globSync("registry/lib/*.css").map((path) => parse(path).name);
const libs = globSync("registry/lib/*.{ts,tsx,css}")
  .sort()
  .map((path) => {
    const { name, base } = parse(path);
    return {
      name,
      type: "registry:lib",
      files: [{ path, type: "registry:lib", target: "registry/lib/" + base }],
      registryDependencies: base.endsWith(".tsx") ? styles.map(url) : [],
    };
  });
const entries = catalog();
const { direct, nested } = compositions(entries);
const items = entries.map(({ slug, file, meta }) => {
  const source = readFileSync(file, "utf8");
  const required = libs.filter(
    ({ name }) =>
      styles.includes(name) || source.includes("registry/lib/" + name),
  );
  const dependencies = [
    ...required.map(({ name }) => url(name)),
    ...direct(slug)
      .filter((name) => !required.some((lib) => lib.name === name))
      .map(url),
  ];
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
        // Preserve the relative directory layout across categories.
        target:
          "components/trivionix/" +
          (nested.has(slug) ? relative("registry", file) : slug + ".tsx"),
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
