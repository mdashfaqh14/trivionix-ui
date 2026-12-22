"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SliderProps = {
  /** Visible measure name. */
  label?: string;
  /** Expose the upper thumb. */
  range?: boolean;
  /** Minimum level. */
  min?: number;
  /** Maximum level. */
  max?: number;
  /** Native step size. */
  step?: number;
  /** Initial lower level. */
  defaultValue?: number;
  /** Initial upper level. */
  defaultEnd?: number;
  /** Disable adjustment. */
  disabled?: boolean;
  /** Receive one or two levels. */
  onValueChange?: (levels: number[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Slider({
  label = "Mix level",
  range = false,
  min = 0,
  max = 100,
  step = 1,
  defaultValue = min + (max - min) / 4,
  defaultEnd = min + (3 * (max - min)) / 4,
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: SliderProps) {
  const reduced = useReducedMotion();
  const [levels, set] = useState([defaultValue, defaultEnd]);
  const values = levels.slice(0, range ? 2 : 1);
  const percent = (level: number) => (100 * (level - min)) / (max - min || 1);
  function change(i: number, n: number) {
    const next = [...levels];
    next[i] = range ? (i ? Math.max(next[0], n) : Math.min(next[1], n)) : n;
    set(next);
    onValueChange(next.slice(0, range ? 2 : 1));
  }
  return (
    <>
      <style>{`.tx-slider{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-slider:focus-visible,.tx-slider :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-slider button{cursor:pointer}
 .tx-slider{width:19rem;padding:14px;background:var(--tx-surface);border-radius:var(--tx-radius)}
.tx-slider>div{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.tx-slider output{font:500 14px var(--tx-font-mono);font-variant-numeric:tabular-nums}
.tx-slider .rail{position:relative;margin:8px 10px 0;height:40px}
.tx-slider .rail::before,.tx-slider b{content:"";position:absolute;top:18px;height:4px;left:0;right:0;background:var(--tx-line);border-radius:8px}
.tx-slider b{background:var(--tx-accent)}
.tx-slider input{appearance:none;position:absolute;left:-10px;top:0;width:calc(100% + 20px);height:40px;background:transparent;cursor:pointer;margin:0}
.tx-slider .rail:has(input+input) input{pointer-events:none}
.tx-slider input::-webkit-slider-thumb{appearance:none;pointer-events:auto;width:20px;height:20px;border-radius:50%;background:var(--tx-surface);border:5px solid var(--tx-accent);transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-slider input::-moz-range-thumb{pointer-events:auto;width:10px;height:10px;border-radius:50%;background:var(--tx-surface);border:5px solid var(--tx-accent)}
.tx-slider input:active::-webkit-slider-thumb{transform:scale(1.12)}
.tx-slider input:focus-visible{z-index:1}
.tx-slider .ticks{margin:0 10px}
.tx-slider i{width:1px;height:6px;background:var(--tx-muted)}
.tx-slider:has(:disabled){color:var(--tx-muted)}
 @media(prefers-reduced-motion:reduce){.tx-slider,.tx-slider *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-slider,.tx-slider[data-motion=off],[data-motion=off] .tx-slider *,.tx-slider[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-slider " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div>
          {label}
          <output>{values.join(" – ")}</output>
        </div>
        <div className="rail">
          <b
            style={{
              left: (range ? percent(values[0]) : 0) + "%",
              right: 100 - percent(values[values.length - 1]) + "%",
            }}
          />
          {values.map((value, i) => (
            <input
              key={i}
              type="range"
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              aria-label={(range ? (i ? "Upper " : "Lower ") : "") + label}
              value={value}
              onChange={(e) => change(i, e.target.valueAsNumber)}
            />
          ))}
        </div>
        <div className="ticks" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} />
          ))}
        </div>
      </div>
    </>
  );
}
export default Slider;
