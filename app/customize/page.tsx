"use client";
import { useState } from "react";
import Pricing from "@/registry/blocks/pricing-toggle/demo";
import Tabs from "@/registry/navigation/animated-tabs/demo";
import Tilt from "@/registry/cards/tilt-card/demo";
import { Shell } from "../site/shell";
import { Editor, Live } from "../site/editor";
import { useSettings } from "../site/use-settings";

const demos = {
  "pricing-toggle": Pricing,
  "animated-tabs": Tabs,
  "tilt-card": Tilt,
};
export default function Customize() {
  const studio = useSettings();
  const [slug, select] = useState<keyof typeof demos>("pricing-toggle");
  const Demo = demos[slug];
  return (
    <Shell studio={studio} custom>
      <main className="wrap workspace">
        <section>
          <h1 className="page-title">
            Theme customizer<span>.</span>
          </h1>
          <div className="row">
            <h2>Live preview</h2>
            <select
              aria-label="Preview component"
              value={slug}
              onChange={(e) => select(e.target.value as keyof typeof demos)}
            >
              {Object.keys(demos).map((i) => (
                <option key={i} value={i}>
                  {i.replaceAll("-", " ")}
                </option>
              ))}
            </select>
          </div>
          <Live studio={studio}>
            <Demo />
          </Live>
        </section>
        <Editor studio={studio} slug={slug} />
      </main>
    </Shell>
  );
}
