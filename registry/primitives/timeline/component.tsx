"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TimelineProps = {
  /** Waypoints in route order with valid time strings. */
  items?: { title: string; detail: string; time: string }[];
  /** Position notes on one or both sides. */
  layout?: "vertical" | "alternating";
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Timeline({
  items = [
    { time: "07:20", title: "Set out", detail: "Leave the lower gate." },
    { time: "09:15", title: "Cross creek", detail: "Take the footbridge." },
    { time: "11:40", title: "Reach pass", detail: "Record wind speed." },
  ],
  layout = "vertical",
  className = "",
  style = {},
}: TimelineProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-timeline{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-timeline:focus-visible,.tx-timeline :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-timeline button{cursor:pointer}
 .tx-timeline{width:100%;padding:0;margin:0;list-style:none}.tx-timeline li{position:relative;padding:0 0 20px 18px;border-left:1px solid var(--tx-muted)}.tx-timeline li:last-child{padding-bottom:0;border-color:transparent}.tx-timeline li::before{content:"";position:absolute;top:0;left:-5px;width:9px;height:9px;border-radius:50%;background:var(--tx-accent)}.tx-timeline details{overflow-wrap:anywhere;font-size:14px}.tx-timeline summary{cursor:pointer;font-weight:600;display:block;font-size:15px}.tx-timeline summary::after{content:" +";color:var(--tx-muted)}.tx-timeline [open] summary::after{content:" −"}.tx-timeline time{display:block;color:var(--tx-muted);font:12px/1.25 var(--tx-font-mono);font-variant-numeric:tabular-nums;margin-bottom:4px}.tx-timeline[data-layout=alternating] li{margin-left:50%}.tx-timeline[data-layout=alternating] li:nth-child(even) details{transform:translateX(calc(-100% - 36px));text-align:right}
 @media(prefers-reduced-motion:reduce){.tx-timeline,.tx-timeline *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-timeline,.tx-timeline[data-motion=off],[data-motion=off] .tx-timeline *,.tx-timeline[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <ol
        className={"tx-timeline " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-layout={layout}
      >
        {items.map(({ title, time, detail }, i) => (
          <li key={i}>
            <details>
              <summary>
                <time>{time}</time>
                {title}
              </summary>
              {detail}
            </details>
          </li>
        ))}
      </ol>
    </>
  );
}
export default Timeline;
