import { execFileSync, spawnSync } from "node:child_process";
import { globSync } from "node:fs";
import { basename } from "node:path";
const slugs = globSync("tests/components/*.spec.ts")
  .map((path) => basename(path, ".spec.ts"))
  .sort();
let full = slugs;
if (!process.argv.includes("--full")) {
  const paths = ["--", "registry", "tests/components"];
  const git = (...args: string[]) =>
    execFileSync("git", [...args, ...paths], { encoding: "utf8" }).split("\0");
  const files = [
    ...git("diff", "--no-renames", "--name-only", "-z", "origin/main"),
    ...git("ls-files", "--others", "--exclude-standard", "-z"),
  ];
  full = slugs.filter((slug) =>
    files.some(
      (file) =>
        file === "tests/components/" + slug + ".spec.ts" ||
        (file.startsWith("registry/") &&
          file.split("/").slice(2, -1).includes(slug)),
    ),
  );
}
console.log("Full matrix:", full.join(", ") || "(none)");
console.log(
  "Smoke:",
  slugs.filter((s) => !full.includes(s)).join(", ") || "(none)",
);
const result = spawnSync("pnpm", ["run", "check:gates"], {
  stdio: "inherit",
  env: { ...process.env, TX_FULL_SLUGS: JSON.stringify(full) },
});
process.exitCode = result.status ?? 1;
