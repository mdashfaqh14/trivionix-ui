"use client";
import { useState } from "react";
import { States } from "@/app/preview/states";
import Separator from "./component";
function Example({ initial = false }: { initial?: boolean }) {
  const [vertical, set] = useState(initial);
  return (
    <div className="tx-divider-demo">
      <div>
        Draft
        <Separator orientation={vertical ? "vertical" : "horizontal"} />
        Release
      </div>
      <button
        type="button"
        aria-pressed={vertical}
        onClick={() => set(!vertical)}
      >
        Vertical divider
      </button>
    </div>
  );
}
export default function Demo() {
  return (
    <>
      <style>{`.tx-divider-demo{width:100%;text-align:center;font:500 15px var(--tx-font-display);color:var(--tx-ink)}
.tx-divider-demo>div{display:flex;gap:12px;align-items:center;justify-content:center;min-height:80px}
.tx-divider-demo>div:has([aria-orientation=horizontal]){flex-direction:column}
.tx-divider-demo button{margin-top:12px;cursor:pointer;padding:9px 12px;border-radius:var(--tx-radius);border:1px solid var(--tx-line);background:var(--tx-surface)}
.tx-divider-demo button[aria-pressed=true]{background:var(--tx-ink);color:var(--tx-surface)}
.tx-divider-demo button:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}`}</style>
      <States
        examples={[
          ["Horizontal", <Example key="h" />],
          ["Vertical", <Example key="v" initial />],
        ]}
      />
    </>
  );
}
