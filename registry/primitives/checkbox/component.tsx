"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type CheckboxProps = {
  /** Clickable label. */
  label?: string;
  /** Initial checkbox state. */
  defaultChecked?: boolean | "mixed";
  /** Form field name. */
  name?: string;
  /** Submitted value when checked. */
  value?: string;
  /** Disable the field. */
  disabled?: boolean;
  /** Receive user changes. */
  onCheckedChange?: (checked: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Checkbox({
  label = "Include all trail notes",
  defaultChecked = "mixed",
  name = "notes",
  value = "all",
  disabled = false,
  onCheckedChange = () => {},
  className = "",
  style = {},
}: CheckboxProps) {
  const reduced = useReducedMotion();
  const [state, set] = useState(defaultChecked);
  return (
    <>
      <style>{`.tx-checkbox{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-checkbox:focus-visible,.tx-checkbox :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-checkbox button{cursor:pointer}
 .tx-checkbox{position:relative;display:flex;align-items:center;gap:12px;cursor:pointer;border:1px solid var(--tx-line);background:var(--tx-surface);border-radius:var(--tx-radius);padding:14px 18px;overflow-wrap:anywhere}
.tx-checkbox input{position:absolute;opacity:0;width:22px;height:22px;cursor:inherit}
.tx-checkbox span{position:relative;width:22px;height:22px;flex:none;border:1px solid var(--tx-muted);border-radius:min(6px,var(--tx-radius))}
.tx-checkbox input:focus-visible+span{outline:2px solid var(--tx-ink);outline-offset:3px}
.tx-checkbox input:is(:checked,:indeterminate)+span{background:var(--tx-accent);border-color:var(--tx-accent)}
.tx-checkbox span::before,.tx-checkbox span::after{content:"";position:absolute;display:block;height:2px;border-radius:1px;background:var(--tx-accent-ink);transform-origin:left center;transform:scaleX(0)}
.tx-checkbox span::before{width:6px;left:4px;top:9px}
.tx-checkbox span::after{width:11px;left:7px;top:13px}
.tx-checkbox input:indeterminate+span::before{width:12px;transform:none}
.tx-checkbox input:checked+span::before{transform:rotate(45deg);animation:tx-check-short calc(var(--tx-dur-fast)*.4) var(--tx-ease) both}
.tx-checkbox input:checked+span::after{transform:rotate(-45deg);animation:tx-check-long calc(var(--tx-dur-fast)*.6) var(--tx-ease) calc(var(--tx-dur-fast)*.4) both}
@keyframes tx-check-short{from{transform:rotate(45deg) scaleX(0)}}
@keyframes tx-check-long{from{transform:rotate(-45deg) scaleX(0)}}
@media(prefers-reduced-motion:reduce){.tx-checkbox span::before,.tx-checkbox span::after{animation:none!important}}
[data-motion=off] .tx-checkbox span::before,[data-motion=off] .tx-checkbox span::after,.tx-checkbox[data-motion=off] span::before,.tx-checkbox[data-motion=off] span::after{animation:none!important}
 @media(prefers-reduced-motion:reduce){.tx-checkbox,.tx-checkbox *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-checkbox,.tx-checkbox[data-motion=off],[data-motion=off] .tx-checkbox *,.tx-checkbox[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <label
        className={"tx-checkbox " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <input
          type="checkbox"
          name={name}
          value={value}
          disabled={disabled}
          ref={(node) => {
            if (node) node.indeterminate = state === "mixed";
          }}
          checked={state === true}
          onChange={(e) => {
            set(e.target.checked);
            onCheckedChange(e.target.checked);
          }}
        />
        <span aria-hidden="true"></span>
        {label}
      </label>
    </>
  );
}
export default Checkbox;
