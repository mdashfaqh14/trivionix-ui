"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SwitchProps = {
  /** Setting name. */
  label?: string;
  /** Initial position. */
  defaultChecked?: boolean;
  /** Prevent changes. */
  disabled?: boolean;
  /** Receive the next state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Switch({
  label = "Quiet hours",
  defaultChecked = false,
  disabled = false,
  onCheckedChange = () => {},
  className = "",
  style = {},
}: SwitchProps) {
  const reduced = useReducedMotion();
  const [checked, set] = useState(defaultChecked);
  return (
    <>
      <style>{`.tx-switch{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-switch:focus-visible,.tx-switch :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-switch button{cursor:pointer}
 .tx-switch{display:flex;align-items:center;text-align:start;gap:12px;padding:10px 12px;border-radius:var(--tx-radius);cursor:pointer;overflow-wrap:anywhere;background:var(--tx-surface);border:1px solid var(--tx-line)}
.tx-switch span{display:block;flex:none;width:46px;padding:3px;border-radius:20px;background:var(--tx-muted)}
.tx-switch i{display:block;height:20px;width:20px;border-radius:50%;background:var(--tx-surface);transition:transform var(--tx-dur) cubic-bezier(.22,1.55,.43,1)}
.tx-switch[aria-checked=true] span{background:var(--tx-accent)}
.tx-switch[aria-checked=true] i{background:var(--tx-accent-ink);transform:translateX(20px)}
.tx-switch:disabled{color:var(--tx-muted);cursor:not-allowed}
 @media(prefers-reduced-motion:reduce){.tx-switch,.tx-switch *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-switch,.tx-switch[data-motion=off],[data-motion=off] .tx-switch *,.tx-switch[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <button
        className={"tx-switch " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => {
          set(!checked);
          onCheckedChange(!checked);
        }}
      >
        <span aria-hidden="true">
          <i />
        </span>
        {label}
      </button>
    </>
  );
}
export default Switch;
