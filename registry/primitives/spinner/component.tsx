"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SpinnerProps = {
  /** Accessible loading message. */
  label?: string;
  /** Motion and shape. */
  variant?: "ring" | "dots" | "bars";
  /** Indicator size. */
  size?: "sm" | "md";
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Spinner({
  label = "Loading",
  variant = "ring",
  size = "md",
  className = "",
  style = {},
}: SpinnerProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-spinner{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-spinner:focus-visible,.tx-spinner :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-spinner button{cursor:pointer}
 .tx-spinner{display:inline-flex;gap:10px;align-items:center}.tx-spinner [aria-hidden]{width:26px;height:26px;color:var(--tx-accent);display:flex;align-items:center;justify-content:space-between}.tx-spinner[data-size=sm] [aria-hidden]{width:18px;height:18px}.tx-spinner[data-variant=ring] [aria-hidden]{border:3px solid;border-inline-end-color:transparent;border-radius:50%;animation:tx-spin calc(var(--tx-dur)*3) linear infinite}.tx-spinner:not([data-variant=ring]) i{width:24%;background:currentColor;border-radius:var(--tx-radius);animation:tx-spin-pulse calc(var(--tx-dur)*2) var(--tx-ease) alternate infinite}.tx-spinner[data-variant=dots] i{aspect-ratio:1;border-radius:50%}.tx-spinner[data-variant=bars] i{height:78%}.tx-spinner[data-variant=bars] i:nth-child(2){height:100%}.tx-spinner:not([data-variant=ring]) i:nth-child(2){animation-delay:var(--tx-dur-fast)}.tx-spinner:not([data-variant=ring]) i:last-child{animation-delay:var(--tx-dur-slow)}@keyframes tx-spin{to{transform:rotate(1turn)}}@keyframes tx-spin-pulse{to{opacity:.5;transform:scaleY(.45)}}
 @media(prefers-reduced-motion:reduce){.tx-spinner,.tx-spinner *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-spinner,.tx-spinner[data-motion=off],[data-motion=off] .tx-spinner *,.tx-spinner[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <span
        className={"tx-spinner " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="status"
        data-variant={variant}
        data-size={size}
      >
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
      </span>
    </>
  );
}
export default Spinner;
