import { globSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, basename } from "node:path";
export function write(path: string, value: unknown) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + "\n");
}
export function catalog() {
  return globSync("registry/*/*/component.tsx")
    .sort()
    .map((file) => {
      const dir = dirname(file),
        slug = basename(dir),
        path = dir + "/meta.json";
      const meta = JSON.parse(readFileSync(path, "utf8"));
      return { file, dir, slug, path, meta };
    });
}
