"use client";
import { useState } from "react";
import { States } from "@/app/preview/states";
import Typography from "./component";
function Example({ initial = false }: { initial?: boolean }) {
  const [large, set] = useState(initial);
  return (
    <div className="tx-reading">
      <button type="button" aria-pressed={large} onClick={() => set(!large)}>
        Larger text
      </button>
      <Typography size={large ? "large" : "standard"} />
    </div>
  );
}
export default function Demo() {
  return (
    <>
      <style>{`.tx-reading{min-width:0;max-width:100%}
.tx-reading button{cursor:pointer;padding:8px 12px;margin-bottom:14px;border-radius:var(--tx-radius);border:1px solid var(--tx-line);font:500 14px var(--tx-font-display);color:var(--tx-ink)}
.tx-reading button:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
.tx-reading button[aria-pressed=true]{background:var(--tx-ink);color:var(--tx-surface)}`}</style>
      <States
        examples={[
          ["Standard", <Example key="s" />],
          ["Large", <Example key="l" initial />],
        ]}
      />
    </>
  );
}
