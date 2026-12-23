"use client";
import { floatPanel } from "@/registry/lib/floating";
import { useLayoutEffect, useRef } from "react";
import { type CSSProperties, useState, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TooltipProps = {
  /** Trigger label. */
  label?: string;
  /** Concise descriptive text. */
  hint?: string;
  /** Position above or below. */
  side?: "top" | "bottom";
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Tooltip({
  label = "Map scale",
  hint = "One grid square covers 2 km.",
  side = "top",
  className = "",
  style = {},
}: TooltipProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    [open, set] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const anchor = trigger.current,
      overlay = panel.current;
    if (!open || !anchor || !overlay) return;
    const dispose = floatPanel(anchor, overlay, {
      width: 256,
      align: "center",
      placement: side,
      gap: 0,
    });
    return dispose;
  }, [open, side]);
  return (
    <>
      <style>{`.tx-tooltip{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-tooltip:focus-visible,.tx-tooltip :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-tooltip button{cursor:pointer}
 .tx-tooltip{position:relative;width:16rem;text-align:center}
.tx-tooltip[data-side=top]{padding-top:64px}
.tx-tooltip[data-side=bottom]{padding-bottom:64px}
.tx-tooltip button{border:1px solid var(--tx-line);border-radius:var(--tx-radius);background:var(--tx-surface);padding:10px 16px;text-decoration:underline dotted;text-underline-offset:5px}
.tx-tooltip span{position:absolute;left:0;right:0;z-index:1;background:var(--tx-ink);color:var(--tx-canvas);font-size:14px;line-height:1.4;padding:8px;border-radius:calc(var(--tx-radius)*.7);animation:tx-hint-enter var(--tx-dur-fast) var(--tx-ease);overflow-wrap:anywhere}
.tx-tooltip[data-side=top] span{bottom:52px}
.tx-tooltip[data-side=bottom] span{top:52px}
@keyframes tx-hint-enter{from{opacity:0;transform:translateY(2px)}}
.tx-tooltip span{border:0} @media(prefers-reduced-motion:reduce){.tx-tooltip,.tx-tooltip *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-tooltip,.tx-tooltip[data-motion=off],[data-motion=off] .tx-tooltip *,.tx-tooltip[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-tooltip " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-side={side}
        onMouseLeave={(e) => {
          if (!e.currentTarget.matches(":focus-within")) set(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") set(false);
        }}
      >
        <button
          ref={trigger}
          type="button"
          aria-describedby={id}
          onMouseEnter={() => set(true)}
          onFocus={() => set(true)}
          onClick={() => set(true)}
          onBlur={() => set(false)}
        >
          {label}
        </button>
        <span ref={panel} role="tooltip" id={id} hidden={!open}>
          {hint}
        </span>
      </div>
    </>
  );
}
export default Tooltip;
