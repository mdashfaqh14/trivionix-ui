import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { catalog } from "../scripts/catalog";
import { compositions } from "../scripts/composition";

const entries = catalog();
const parts = compositions(entries);
const installed = (slug: string) =>
  JSON.parse(readFileSync("public/r/" + slug + ".json", "utf8"));
for (const { slug } of entries) {
  const children = parts.direct(slug);
  if (!children.length) continue;
  test(
    slug + " composes portable HTML and installable React dependencies",
    () => {
      const parent = installed(slug);
      const file = parent.files[0];
      let hasMarkup = false;
      for (const name of children) {
        const child = installed(name).files[0];
        expect(
          parent.registryDependencies.map(
            (href: string) => new URL(href).pathname,
          ),
        ).toContain("/r/" + name + ".json");
        if (child.type === "registry:lib") {
          expect(file.content).toContain('from "@/registry/lib/' + name + '"');
          expect(child.target).toBe("registry/lib/" + name + ".ts");
          for (const suffix of ["template", "html"])
            expect(
              readFileSync("public/html/" + slug + "." + suffix, "utf8"),
            ).toContain('window.txParts["' + name + '"]');
          continue;
        }
        hasMarkup = true;
        const path = relative(dirname(file.target), child.target).replace(
          /\.tsx$/,
          "",
        );
        expect(file.content).toContain('from "' + path + '"');
        expect(join(dirname(file.target), path + ".tsx")).toBe(child.target);
      }
      for (const type of ["template", "html"]) {
        const html = readFileSync("public/html/" + slug + "." + type, "utf8");
        expect(html).not.toContain("tx:include");
        if (hasMarkup) expect(html).toContain("<style data-part>");
        expect(html).toContain("<script data-part>");
      }
      expect(() => parts.inline(slug, "")).toThrow(/missing include/);
    },
  );
}
