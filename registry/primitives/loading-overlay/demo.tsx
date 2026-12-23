"use client";
import { States } from "@/app/preview/states";
import LoadingOverlay from "./component";
export default function Demo() {
  return (
    <>
      <style>
        {
          ".tx-states button[data-demo]{font:500 14px/1.4 var(--tx-font-display);color:var(--tx-ink);background:var(--tx-surface-2);padding:7px 12px;border-radius:var(--tx-radius);cursor:pointer}.tx-states [data-demo]:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}"
        }
      </style>
      <States
        examples={[
          [
            "Busy",
            <Sample key="Busy" loading={true} label="Updating route">
              <button type="button" data-demo="">
                Open route
              </button>
            </Sample>,
          ],
          [
            "Ready",
            <Sample key="Ready" loading={false} label="Reading notes">
              <button type="button" data-demo="">
                Open notes
              </button>
            </Sample>,
          ],
        ]}
      />
    </>
  );
}
import { useState } from "react";
import type { LoadingOverlayProps } from "./component";
function Sample({ loading = true, ...props }: LoadingOverlayProps) {
  const [busy, set] = useState(loading);
  return (
    <>
      <LoadingOverlay loading={busy} {...props} />
      <button type="button" data-demo="" onClick={() => set(!busy)}>
        {busy ? "Finish" : "Load"}
      </button>
    </>
  );
}
