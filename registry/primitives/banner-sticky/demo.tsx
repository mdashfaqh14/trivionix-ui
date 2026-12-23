"use client";
import { States } from "@/app/preview/states";
import BannerSticky from "./component";
export default function Demo() {
  return (
    <>
      <style>
        {
          ".notice-demo{width:100%;height:205px;overflow:auto;padding:6px}.notice-demo p{font:15px/1.4 var(--tx-font-display);margin:0;padding:20px 8px}.tx-states button[data-demo]{font:500 14px/1.4 var(--tx-font-display);color:var(--tx-ink);background:var(--tx-surface-2);padding:7px 12px;border-radius:var(--tx-radius);cursor:pointer}.tx-states [data-demo]:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}"
        }
      </style>
      <States
        examples={[
          [
            "Top · optional",
            <Sample
              key="Top · optional"
              position="top"
              dismissible={true}
              dismissLabel="Dismiss"
              message="Trail closed until noon."
            />,
          ],
          [
            "Top · persistent",
            <Sample
              key="Top · persistent"
              position="top"
              dismissible={false}
              dismissLabel="Dismiss"
              message="Trail closed until noon."
            />,
          ],
          [
            "Bottom · optional",
            <Sample
              key="Bottom · optional"
              position="bottom"
              dismissible={true}
              dismissLabel="Dismiss"
              message="Sync paused while offline."
            />,
          ],
          [
            "Bottom · persistent",
            <Sample
              key="Bottom · persistent"
              position="bottom"
              dismissible={false}
              dismissLabel="Dismiss"
              message="Sync paused while offline."
            />,
          ],
        ]}
      />
    </>
  );
}
import { useState } from "react";
import type { BannerStickyProps } from "./component";
function Sample(props: BannerStickyProps) {
  const [closed, set] = useState(false);
  const banner = closed ? (
    <button
      type="button"
      data-demo=""
      ref={(node) => {
        node?.focus();
      }}
      onClick={() => set(false)}
    >
      Restore
    </button>
  ) : (
    <BannerSticky {...props} onDismiss={() => set(true)} />
  );
  return (
    <div
      className="notice-demo"
      tabIndex={0}
      role="region"
      aria-label="Scrollable notes"
      onClick={(e) => {
        if ((e.target as Element).hasAttribute("data-demo")) {
          const parent = e.currentTarget;
          requestAnimationFrame(() => parent.querySelector("button")?.focus());
        }
      }}
    >
      {props.position === "top" && banner}
      <p>Route notes</p>
      <p>Check trail conditions.</p>
      <p>Carry water to the pass.</p>
      <p>Follow the lower track.</p>
      <p>Return before dark.</p>
      {props.position === "bottom" && banner}
    </div>
  );
}
