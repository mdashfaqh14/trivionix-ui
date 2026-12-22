"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type MeterProps = {
  /** Current measurement. */
  value?: number;
  /** Lowest value on the scale. */
  min?: number;
  /** Highest value on the scale. */
  max?: number;
  /** Measurement name. */
  label?: string;
  /** Suffix attached to the value. */
  unit?: string;
  /** Optional threshold marker. */
  threshold?: number | null;
  /** Label next to the threshold value. */
  thresholdLabel?: string;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Meter({
  value = 0,
  min = 0,
  max = 100,
  label = "Meter",
  unit = "",
  threshold = null,
  thresholdLabel = "Threshold",
  className = "",
  style = {},
}: MeterProps) {
  const reduced = useReducedMotion();
  const upper = max > min ? max : min + 1,
    clamp = (n: number) => Math.max(min, Math.min(upper, n)),
    reading = clamp(value),
    ratio = (n: number) => (clamp(n) - min) / (upper - min),
    format = (n: number) => (unit ? n + " " + unit : String(n));
  return (
    <>
      <style>{`.tx-meter{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-meter:focus-visible,.tx-meter :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-meter button{cursor:pointer}
 .tx-meter{width:100%;display:grid;gap:10px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.tx-meter>div:first-child{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.tx-meter .track{height:10px;position:relative;border-radius:var(--tx-radius);background:var(--tx-surface-2)}.tx-meter .track span{display:block;height:100%;border-radius:inherit;background:var(--tx-accent);transform-origin:left;transition:transform var(--tx-dur) var(--tx-ease)}.tx-meter i{position:absolute;top:-4px;bottom:-4px;width:2px;transform:translateX(-50%);background:var(--tx-ink);box-shadow:0 0 0 1px var(--tx-canvas)}.tx-meter small{color:var(--tx-muted);font-size:13px}
 @media(prefers-reduced-motion:reduce){.tx-meter,.tx-meter *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-meter,.tx-meter[data-motion=off],[data-motion=off] .tx-meter *,.tx-meter[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-meter " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="meter"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={upper}
        aria-valuenow={reading}
        aria-valuetext={format(reading)}
      >
        <div>
          {label} <strong>{format(reading)}</strong>
        </div>
        <div className="track" aria-hidden="true">
          <span style={{ transform: "scaleX(" + ratio(reading) + ")" }} />
          {threshold !== null && (
            <i style={{ left: ratio(threshold) * 100 + "%" }} />
          )}
        </div>
        {threshold !== null && (
          <small>
            {thresholdLabel} {format(threshold)}
          </small>
        )}
      </div>
    </>
  );
}
export default Meter;
