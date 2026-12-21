// Rebuilds public/r/<slug>.json and public/r/registry.json from registry/**/component.tsx + meta.json.
// Usage: node scripts/build-registry.mjs   (or: npm run build:registry)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const REG = join(ROOT, "registry");
const OUT = join(ROOT, "public", "r");
mkdirSync(OUT, { recursive: true });

const items = [];
for (const type of readdirSync(REG)) {
  const typeDir = join(REG, type);
  if (!statSync(typeDir).isDirectory()) continue;
  for (const slug of readdirSync(typeDir)) {
    const dir = join(typeDir, slug);
    if (!existsSync(join(dir, "meta.json"))) continue;
    const meta = JSON.parse(readFileSync(join(dir, "meta.json"), "utf8"));
    const content = readFileSync(join(dir, "component.tsx"), "utf8");
    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: meta.slug,
      type: "registry:block",
      title: meta.title,
      description: meta.summary.split(". ")[0].replace(/\.$/, "") + ".",
      dependencies: [],
      registryDependencies: [],
      categories: [meta.category],
      files: [{ path: `components/trivionix/${meta.slug}.tsx`, type: "registry:component", content }],
    };
    writeFileSync(join(dir, "registry.json"), JSON.stringify(item, null, 2) + "\n");
    writeFileSync(join(OUT, `${meta.slug}.json`), JSON.stringify(item, null, 2) + "\n");
    const { files, ...rest } = item;
    items.push({ ...rest, files: files.map(({ content, ...f }) => f) });
  }
}
items.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(
  join(OUT, "registry.json"),
  JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "trivionix", homepage: process.env.TRIVIONIX_URL ?? "https://your-domain.com", items }, null, 2) + "\n",
);
console.log(`Built ${items.length} registry items into public/r/`);
