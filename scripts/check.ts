import { execFileSync, spawnSync } from "node:child_process";
import { globSync } from "node:fs";
import { basename } from "node:path";
const slugs = globSync("tests/components/*.spec.ts")
  .map((path) => basename(path, ".spec.ts"))
  .sort();
let full = slugs;
let shared = false;
if (!process.argv.includes("--full")) {
  const paths = [
    "--",
    "registry",
    "tests/components",
    "tests/harness.ts",
    "tests/motion.ts",
  ];
  const git = (...args: string[]) =>
    execFileSync("git", [...args, ...paths], { encoding: "utf8" }).split("\0");
  const files = [
    ...git("diff", "--no-renames", "--name-only", "-z", "origin/main"),
    ...git("ls-files", "--others", "--exclude-standard", "-z"),
  ];
  shared = files.some(
    (file) =>
      file.startsWith("registry/lib/") ||
      file === "tests/harness.ts" ||
      file === "tests/motion.ts",
  );
  full = slugs.filter((slug) =>
    files.some(
      (file) =>
        file === "tests/components/" + slug + ".spec.ts" ||
        (file.startsWith("registry/") &&
          file.split("/").slice(2, -1).includes(slug)),
    ),
  );
  if (shared) {
    const remaining = slugs.filter((slug) => !full.includes(slug));
    const now = new Date();
    const day = Math.floor(
      (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86_400_000,
    );
    // Consecutive blocks cover every remaining component before repeating.
    const sample = Array.from(
      { length: Math.min(5, remaining.length) },
      (_, i) => remaining[(5 * day + i) % remaining.length],
    );
    console.log(
      "Rotating sample (UTC day " + (day + 1) + "):",
      sample.join(", ") || "(none)",
    );
    full.push(...sample);
  }
}
console.log("Full matrix:", full.join(", ") || "(none)");
console.log(
  shared ? "Reduced matrix:" : "Smoke:",
  slugs.filter((s) => !full.includes(s)).join(", ") || "(none)",
);
const result = spawnSync("pnpm", ["run", "check:gates"], {
  stdio: "inherit",
  env: {
    ...process.env,
    TX_SHARED_CHANGED: String(shared),
    TX_FULL_SLUGS: JSON.stringify(full),
  },
});
process.exitCode = result.status ?? 1;
