"use client";
import { States } from "@/app/preview/states";
import Meter from "./component";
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
            "Empty",
            <Sample
              key="Empty"
              label="Tank level"
              value={0}
              min={0}
              max={100}
              unit="L"
              threshold={80}
            />,
          ],
          [
            "Middle",
            <Sample
              key="Middle"
              label="Air temperature"
              value={8}
              min={-10}
              max={20}
              unit="°C"
              threshold={15}
            />,
          ],
          [
            "Threshold",
            <Sample
              key="Threshold"
              label="Archive space"
              value={80}
              min={0}
              max={100}
              unit="GB"
              threshold={80}
            />,
          ],
          [
            "Full",
            <Sample
              key="Full"
              label="Trip capacity"
              value={12}
              min={0}
              max={12}
              unit="seats"
              threshold={10}
            />,
          ],
        ]}
      />
    </>
  );
}
import { useState } from "react";
import type { MeterProps } from "./component";
function Sample({ value = 0, min = 0, max = 100, ...rest }: MeterProps) {
  const [v, set] = useState(value);
  return (
    <>
      <Meter {...rest} min={min} max={max} value={v} />
      <button
        data-demo=""
        type="button"
        onClick={() => set(v === max ? min : Math.min(v + 1, max))}
      >
        Change reading
      </button>
    </>
  );
}
