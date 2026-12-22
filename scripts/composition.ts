import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { catalog } from "./catalog";

type Entry = ReturnType<typeof catalog>[number];
export function compositions(entries: Entry[]) {
  const byName = new Map(entries.map((entry) => [entry.slug, entry]));
  const dependencies = new Map<string, string[]>();
  const nested = new Set<string>();
  for (const { slug, meta, dir, file } of entries) {
    const children: unknown = meta.composes ?? [];
    if (
      !Array.isArray(children) ||
      children.some((name) => typeof name !== "string" || !byName.has(name)) ||
      new Set(children).size !== children.length
    )
      throw Error(slug + ": invalid composes");
    dependencies.set(slug, children);
    const imports = Array.from(
      readFileSync(file, "utf8").matchAll(
        /from\s+["'](\.\.\/[^"']+\/component)["']/g,
      ),
      (m) => m[1],
    );
    const paths = children.map(
      (name) => relative(dir, byName.get(name)!.dir) + "/component",
    );
    if (
      paths.some((path) => !imports.includes(path)) ||
      imports.some((path) => !paths.includes(path))
    )
      throw Error(
        slug +
          ": relative imports must match composes (" +
          paths.join(", ") +
          ")",
      );
    for (const name of children) {
      nested.add(name);
      nested.add(slug);
    }
  }
  function direct(slug: string) {
    return dependencies.get(slug) ?? [];
  }
  function ordered(slug: string) {
    const result = new Set<string>(),
      visiting = new Set<string>();
    function visit(name: string) {
      if (visiting.has(name)) throw Error("Composition cycle at " + name);
      if (result.has(name)) return;
      visiting.add(name);
      for (const child of direct(name)) visit(child);
      visiting.delete(name);
      result.add(name);
    }
    visit(slug);
    return result;
  }
  for (const name of nested) ordered(name);
  function inline(slug: string, html: string) {
    const included = new Set<string>(),
      pending = new Set(direct(slug));
    const output = html.replace(
      /<!--\s*tx:include\s+([\w-]+)\s*-->/g,
      (_, name: string) => {
        if (!pending.delete(name))
          throw Error(slug + ": undeclared or duplicate include " + name);
        const blocks: string[] = [];
        for (const part of ordered(name)) {
          if (included.has(part)) continue;
          included.add(part);
          const source = readFileSync(
            byName.get(part)!.dir + "/index.html",
            "utf8",
          );
          for (const tag of ["style", "script"]) {
            const block = source.match(
              new RegExp(
                "<" + tag + " data-part>[\\s\\S]*?</" + tag + ">",
                "g",
              ),
            );
            if (!block?.length)
              throw Error(part + ": missing " + tag + " data-part");
            blocks.push(...block);
          }
        }
        return blocks.join("\n");
      },
    );
    if (pending.size)
      throw Error(slug + ": missing include " + [...pending].join(", "));
    return output;
  }
  return { direct, inline, nested };
}
