"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SelectNativeProps = {
  /** Visible label. */
  label?: string;
  /** Available choices in display order. */
  options?: string[];
  /** Initial option. */
  defaultValue?: string;
  /** Form field name. */
  name?: string;
  /** Receive the selected option. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function SelectNative({
  label = "Delivery cadence",
  options = ["Daily", "Weekly", "Monthly"],
  defaultValue = options[0],
  name = "cadence",
  onValueChange = () => {},
  className = "",
  style = {},
}: SelectNativeProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-select-native{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-select-native:focus-visible,.tx-select-native :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-select-native button{cursor:pointer}
 .tx-select-native{display:block;width:18rem;padding:14px;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);font-size:14px;font-weight:600}
.tx-select-native span{display:block;position:relative;margin-top:8px}
.tx-select-native select{width:100%;appearance:none;border-radius:calc(var(--tx-radius)*.7);border:1px solid var(--tx-muted);background:var(--tx-canvas);color:var(--tx-ink);cursor:pointer;padding:12px 48px 12px 14px;font-weight:500;font-size:16px}
.tx-select-native option{background:var(--tx-surface);color:var(--tx-ink)}
.tx-select-native svg{position:absolute;right:12px;top:calc(50% - 9px);pointer-events:none;fill:none;stroke:var(--tx-ink);stroke-width:1.8;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-select-native select:focus+svg{transform:scale(1.15);stroke:var(--tx-accent)}
 @media(prefers-reduced-motion:reduce){.tx-select-native,.tx-select-native *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-select-native,.tx-select-native[data-motion=off],[data-motion=off] .tx-select-native *,.tx-select-native[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <label
        className={"tx-select-native " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        {label}
        <span>
          <select
            name={name}
            defaultValue={defaultValue}
            onChange={(e) => onValueChange(e.target.value)}
          >
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
            <path d="M5 7L9 3L13 7M5 11L9 15L13 11" />
          </svg>
        </span>
      </label>
    </>
  );
}
export default SelectNative;
