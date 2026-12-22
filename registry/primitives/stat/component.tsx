"use client";
import { type CSSProperties, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type StatProps = {
  /** Metric name. */
  label?: string;
  /** Formatted value with units. */
  value?: string;
  /** Signed percentage change. */
  delta?: number;
  /** Time window. */
  period?: string;
  /** Comparison details. */
  comparison?: string;
  /** Optional trend graphic. */
  sparkline?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Stat({
  label = "Trail visits",
  value = "1,204",
  delta = 12,
  period = "this week",
  comparison = "Compared with the previous seven days.",
  sparkline = (
    <svg width="96" height="36" viewBox="0 0 96 36" aria-hidden="true">
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        points="0,32 16,22 32,28 48,12 64,16 80,5 96,3"
      />
    </svg>
  ),
  className = "",
  style = {},
}: StatProps) {
  const reduced = useReducedMotion();
  const [open, toggle] = useState(false);
  return (
    <>
      <style>{`.tx-stat{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-stat:focus-visible,.tx-stat :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-stat button{cursor:pointer}
 .tx-stat{width:100%;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;padding:14px;background:var(--tx-surface);border-radius:var(--tx-radius);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.tx-stat>span,.tx-stat p,.tx-stat button{grid-column:1/-1}.tx-stat strong{font-size:clamp(24px,5vw,36px);font-weight:600;line-height:1.1}.tx-stat svg{color:var(--tx-accent);max-width:100%}.tx-stat button{justify-self:start;font-weight:bold}.tx-stat button span{font-weight:500;color:var(--tx-muted);text-decoration:underline;text-underline-offset:3px}.tx-stat p{margin:0;font-size:14px}
 @media(prefers-reduced-motion:reduce){.tx-stat,.tx-stat *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-stat,.tx-stat[data-motion=off],[data-motion=off] .tx-stat *,.tx-stat[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-stat " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <span>{label}</span>
        <strong>{value}</strong>
        {sparkline}
        <button
          type="button"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {delta > 0 ? "+" : ""}
          {delta}% <span>{period}</span>
        </button>
        <p hidden={!open}>{comparison}</p>
      </div>
    </>
  );
}
export default Stat;
