import { existsSync, readFileSync } from "node:fs";
import type { JSONReport, JSONReportSuite } from "@playwright/test/reporter";
import { catalog, write } from "./catalog";
export function buildMeta() {
  const path = "playwright-report/results.json";
  const report: JSONReport | undefined = existsSync(path)
    ? JSON.parse(readFileSync(path, "utf8"))
    : undefined;
  for (const { slug, meta, path } of catalog()) {
    const checks: Record<string, boolean> = {};
    function visit(suite: JSONReportSuite) {
      if (
        suite.file
          .replaceAll("\\", "/")
          .endsWith("components/" + slug + ".spec.ts")
      ) {
        for (const spec of suite.specs) {
          checks[suite.title + " / " + spec.title] =
            spec.tests.length > 0 &&
            spec.tests.every(
              (t) =>
                t.status === "expected" &&
                t.results.at(-1)?.status === "passed",
            );
        }
      }
      suite.suites?.forEach(visit);
    }
    report?.suites.forEach(visit);
    const values = Object.values(checks);
    const passed = values.filter(Boolean).length,
      review = values.length - passed;
    const score = values.length
      ? Math.round((100 * passed) / values.length)
      : 0;
    write(path, { ...meta, qualityCheck: { score, passed, review, checks } });
  }
}
if (process.argv[1]?.endsWith("build-meta.ts")) buildMeta();
