"use client";
import { States } from "@/app/preview/states";
import StatusDot from "./component";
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
            "Online · sm",
            <Sample
              key="Online · sm"
              status="online"
              size="sm"
              label="Connected"
            />,
          ],
          [
            "Online · md",
            <Sample
              key="Online · md"
              status="online"
              size="md"
              label="Connected"
            />,
          ],
          [
            "Away · sm",
            <Sample key="Away · sm" status="away" size="sm" label="Idle" />,
          ],
          [
            "Away · md",
            <Sample key="Away · md" status="away" size="md" label="Idle" />,
          ],
          [
            "Offline · sm",
            <Sample
              key="Offline · sm"
              status="offline"
              size="sm"
              label="Disconnected"
            />,
          ],
          [
            "Offline · md",
            <Sample
              key="Offline · md"
              status="offline"
              size="md"
              label="Disconnected"
            />,
          ],
          [
            "Busy · sm",
            <Sample
              key="Busy · sm"
              status="busy"
              size="sm"
              label="Transmitting"
            />,
          ],
          [
            "Busy · md",
            <Sample
              key="Busy · md"
              status="busy"
              size="md"
              label="Transmitting"
            />,
          ],
        ]}
      />
    </>
  );
}
import { useState } from "react";
import type { StatusDotProps } from "./component";
function Sample({ status, size, label }: StatusDotProps) {
  const [changed, set] = useState(false);
  const online = status === "online";
  return (
    <>
      <StatusDot
        size={size}
        label={changed ? (online ? "Disconnected" : "Connected") : label}
        status={changed ? (online ? "offline" : "online") : status}
      />
      <button type="button" data-demo="" onClick={() => set(!changed)}>
        Change status
      </button>
    </>
  );
}
