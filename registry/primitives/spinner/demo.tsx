"use client";
import { States } from "@/app/preview/states";
import Spinner from "./component";
export default function Demo() {
  return (
    <>
      <style>
        {
          ".tx-states button[data-demo]{font:500 14px/1.4 var(--tx-font-display);color:var(--tx-ink);background:var(--tx-surface-2);padding:7px 12px;border-radius:var(--tx-radius);cursor:pointer}.tx-states [data-demo]:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}"
        }
      </style>
      <States
        compact
        examples={[
          [
            "Ring · sm",
            <Sample
              key="Ring · sm"
              variant="ring"
              size="sm"
              label="Saving draft"
            />,
          ],
          [
            "Ring · md",
            <Sample
              key="Ring · md"
              variant="ring"
              size="md"
              label="Saving draft"
            />,
          ],
          [
            "Dots · sm",
            <Sample
              key="Dots · sm"
              variant="dots"
              size="sm"
              label="Reading map"
            />,
          ],
          [
            "Dots · md",
            <Sample
              key="Dots · md"
              variant="dots"
              size="md"
              label="Reading map"
            />,
          ],
          [
            "Bars · sm",
            <Sample
              key="Bars · sm"
              variant="bars"
              size="sm"
              label="Indexing routes"
            />,
          ],
          [
            "Bars · md",
            <Sample
              key="Bars · md"
              variant="bars"
              size="md"
              label="Indexing routes"
            />,
          ],
        ]}
      />
    </>
  );
}
import { useState } from "react";
import type { SpinnerProps } from "./component";
function Sample(props: SpinnerProps) {
  const [done, set] = useState(false);
  return (
    <>
      {done ? <span role="status">Complete</span> : <Spinner {...props} />}
      <button type="button" data-demo="" onClick={() => set(!done)}>
        {done ? "Restart" : "Finish"}
      </button>
    </>
  );
}
