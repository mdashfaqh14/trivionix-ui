"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ProgressProps = {
  /** Accessible task name. */
  label?: string;
  /** Completion from zero to one hundred. */
  value?: number;
  /** Progress geometry. */
  variant?: "linear" | "circular" | "steps";
  /** Number of segments for the steps variant. */
  steps?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Progress({
  label = "Route export",
  value = 60,
  variant = "linear",
  steps = 5,
  className = "",
  style = {},
}: ProgressProps) {
  const reduced = useReducedMotion();
  const v = Math.min(100, Math.max(0, value)),
    count =
      variant === "steps" ? Math.min(40, Math.max(1, Math.floor(steps))) : 1;
  return (
    <>
      <style>{`.tx-progress{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-progress:focus-visible,.tx-progress :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-progress button{cursor:pointer}
 .tx-progress{width:100%}.tx-progress .summary,.tx-progress .track{display:flex;justify-content:space-between;gap:5px}.tx-progress strong{font-variant-numeric:tabular-nums}.tx-progress .track,.tx-progress svg{margin:12px auto 0}.tx-progress .track span{height:9px;flex:1;border-radius:var(--tx-radius);overflow:hidden;background:var(--tx-surface-2)}.tx-progress i{display:block;height:100%;background:var(--tx-accent);transform-origin:left;transition:transform var(--tx-dur) var(--tx-ease)}.tx-progress+[data-advance]{font:14px/1.4 var(--tx-font-display);cursor:pointer;color:var(--tx-ink);text-decoration:underline;text-underline-offset:4px}.tx-progress+[data-advance]:focus-visible{outline:2px solid var(--tx-ink);outline-offset:4px}
 @media(prefers-reduced-motion:reduce){.tx-progress,.tx-progress *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-progress,.tx-progress[data-motion=off],[data-motion=off] .tx-progress *,.tx-progress[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-progress " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div role="progressbar" aria-label={label} aria-valuenow={v}>
          <div className="summary">
            {label} <strong>{v}%</strong>
          </div>
          {variant === "circular" ? (
            <svg aria-hidden="true" width="76" height="76" viewBox="0 0 76 76">
              <circle
                cx="38"
                cy="38"
                r="32"
                fill="none"
                stroke="var(--tx-surface-2)"
                strokeWidth="7"
              />
              <circle
                cx="38"
                cy="38"
                r="32"
                fill="none"
                stroke="var(--tx-accent)"
                strokeWidth="7"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={100 - v}
                transform="rotate(-90 38 38)"
              />
            </svg>
          ) : (
            <div className="track">
              {Array.from({ length: count }, (_, i) => (
                <span key={i}>
                  <i
                    style={{
                      transform:
                        "scaleX(" +
                        Math.min(1, Math.max(0, (v * count) / 100 - i)) +
                        ")",
                    }}
                  />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default Progress;
